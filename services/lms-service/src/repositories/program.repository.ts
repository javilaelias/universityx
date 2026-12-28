import { query } from '../db/postgres';

export interface ProgramSummary {
  id:                string;
  slug:              string;
  name:              string;
  description:       string | null;
  certificate_title: string | null;
  terms:             number;
  total_credits:     number;
}

export interface ProgramCourseRow {
  term:         number;
  position:     number;
  credits:      number;
  area:         string;
  course_id:    string;
  title:        string;
  is_published: boolean;
  has_modules:  boolean;
}

const SUMMARY_SELECT = `
  SELECT p.id, p.slug, p.name, p.description, p.certificate_title, p.terms,
         COALESCE(SUM(pc.credits), 0)::int AS total_credits
  FROM   programs p
  LEFT   JOIN program_courses pc ON pc.program_id = p.id`;

/** Carreras publicadas, con la suma de créditos de su malla. */
export async function findPublishedPrograms(): Promise<ProgramSummary[]> {
  const { rows } = await query<ProgramSummary>(
    `${SUMMARY_SELECT}
     WHERE  p.is_published = true
     GROUP  BY p.id
     ORDER  BY p.name ASC`
  );
  return rows;
}

/** Una carrera publicada por slug, o null (no existe o es borrador). */
export async function findPublishedProgramBySlug(slug: string): Promise<ProgramSummary | null> {
  const { rows } = await query<ProgramSummary>(
    `${SUMMARY_SELECT}
     WHERE  p.slug = $1 AND p.is_published = true
     GROUP  BY p.id`,
    [slug]
  );
  return rows[0] ?? null;
}

/** Cursos de la malla, ordenados por ciclo y posición, con lo necesario para derivar su estado. */
export async function findProgramCourses(programId: string): Promise<ProgramCourseRow[]> {
  const { rows } = await query<ProgramCourseRow>(
    `SELECT pc.term, pc.position, pc.credits, pc.area,
            c.id AS course_id, c.title, COALESCE(c.is_published, false) AS is_published,
            EXISTS (SELECT 1 FROM modules m WHERE m.course_id = c.id) AS has_modules
     FROM   program_courses pc
     JOIN   courses c ON c.id = pc.course_id
     WHERE  pc.program_id = $1
     ORDER  BY pc.term ASC, pc.position ASC`,
    [programId]
  );
  return rows;
}
