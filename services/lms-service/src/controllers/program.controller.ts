import { Request, Response, NextFunction } from 'express';
import * as repo from '../repositories/program.repository';
import type { ProgramCourseRow } from '../repositories/program.repository';
import { cacheGet, cacheSet } from '../db/redis';

// Claves bajo `programs:`; quien cambie una carrera o el estado de un curso invalida `programs:*`.
const LIST_KEY = 'programs:list';
const detailKey = (slug: string) => `programs:detail:${slug}`;
const SLUG_RE = /^[a-z0-9-]{1,120}$/;

export type ProgramCourseStatus = 'available' | 'in_review' | 'coming_soon';

export interface MallaCourse {
  title:   string;
  credits: number;
  area:    string;
  status:  ProgramCourseStatus;
  id?:     string;
}

/** `id` solo en `available`: la malla no expone ids de borradores. */
export function toMallaCourse(row: ProgramCourseRow): MallaCourse {
  const status: ProgramCourseStatus = row.is_published
    ? 'available'
    : row.has_modules ? 'in_review' : 'coming_soon';
  const course: MallaCourse = { title: row.title, credits: row.credits, area: row.area, status };
  if (status === 'available') course.id = row.course_id;
  return course;
}

/** Agrupa por ciclo; incluye los ciclos 1..terms aunque estén vacíos. */
export function groupByTerm(rows: ProgramCourseRow[], terms: number) {
  const last = Math.max(terms, ...rows.map((r) => r.term));
  const out = Array.from({ length: last }, (_, i) => ({ term: i + 1, courses: [] as MallaCourse[] }));
  for (const row of rows) out[row.term - 1].courses.push(toMallaCourse(row));
  return out;
}

// ── GET /programs ─────────────────────────────────────────────────────────────
export async function listPrograms(_req: Request, res: Response, next: NextFunction) {
  try {
    const cached = await cacheGet(LIST_KEY);
    if (cached) { res.json(cached); return; }
    const result = { programs: await repo.findPublishedPrograms() };
    await cacheSet(LIST_KEY, result);
    res.json(result);
  } catch (err) { next(err); }
}

// ── GET /programs/:slug ───────────────────────────────────────────────────────
export async function getProgram(req: Request, res: Response, next: NextFunction) {
  try {
    const { slug } = req.params;
    if (!SLUG_RE.test(slug)) { res.status(404).json({ error: 'Carrera no encontrada' }); return; }

    const cached = await cacheGet(detailKey(slug));
    if (cached) { res.json(cached); return; }

    const program = await repo.findPublishedProgramBySlug(slug);
    if (!program) { res.status(404).json({ error: 'Carrera no encontrada' }); return; }

    const rows = await repo.findProgramCourses(program.id);
    const result = { ...program, terms: groupByTerm(rows, program.terms), term_count: program.terms };
    await cacheSet(detailKey(slug), result);
    res.json(result);
  } catch (err) { next(err); }
}
