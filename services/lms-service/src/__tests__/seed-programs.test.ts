import { describe, it, expect, vi, beforeEach } from 'vitest';
import { cpSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

vi.mock('../db/postgres', () => ({ pool: { query: vi.fn() }, query: vi.fn(), withTransaction: vi.fn() }));
vi.mock('../db/redis', () => ({ cacheInvalidate: vi.fn().mockResolvedValue(undefined) }));

import { withTransaction } from '../db/postgres';
import { cacheInvalidate } from '../db/redis';
import { invalidate, loadPlan, seedPrograms, type Plan } from '../scripts/seed-programs';

const REPO_SEEDS = resolve(__dirname, '..', '..', '..', '..', 'infra', 'seeds');

// ── BD simulada con estado: slugs → ids, filas de malla; ROLLBACK si fn falla ─────────────────
interface Db { courses: Map<string, { id: string; title: string; published: boolean }>; programs: Map<string, { id: string; published: boolean; name: string }>; links: Map<string, Set<string>>; failOn?: RegExp }
let db: Db;
let seq: number;

function fakeClient(state: Db) {
  return {
    query: vi.fn(async (text: string, p: any[] = []) => {
      if (state.failOn?.test(text)) throw new Error('fallo simulado');
      if (/INSERT INTO courses/.test(text)) {
        if (state.courses.has(p[1])) return { rows: [] };
        const id = `c-${++seq}`;
        state.courses.set(p[1], { id, title: p[0], published: false });
        return { rows: [{ id }] };
      }
      if (/SELECT id FROM courses WHERE slug/.test(text)) return { rows: [{ id: state.courses.get(p[0])!.id }] };
      if (/INSERT INTO programs/.test(text)) {
        const prev = state.programs.get(p[0]);
        const row = { id: prev?.id ?? `p-${++seq}`, name: p[1], published: p[5] ? true : prev?.published ?? false };
        state.programs.set(p[0], row);
        return { rows: [{ id: row.id, created: !prev }] };
      }
      if (/DELETE FROM program_courses/.test(text)) { state.links.set(p[0], new Set()); return { rows: [] }; }
      if (/INSERT INTO program_courses/.test(text)) {
        const set = state.links.get(p[0])!;
        if (set.has(p[1])) throw new Error('duplicate key program_courses_pkey');
        set.add(p[1]);
        return { rows: [] };
      }
      throw new Error(`consulta no esperada: ${text}`);
    }),
  };
}

beforeEach(() => {
  seq = 0;
  db = { courses: new Map(), programs: new Map(), links: new Map() };
  vi.mocked(cacheInvalidate).mockClear();
  vi.mocked(withTransaction).mockClear();
  vi.mocked(withTransaction).mockImplementation(async (fn: any) => {
    // copia de trabajo: solo se "commitea" si fn termina bien
    const work: Db = {
      ...db,
      courses: new Map(db.courses), programs: new Map(db.programs),
      links: new Map([...db.links].map(([k, v]) => [k, new Set(v)])),
    };
    const r = await fn(fakeClient(work));
    db = work;
    return r;
  });
});

const totalLinks = () => [...db.links.values()].reduce((n, s) => n + s.size, 0);

describe('seed:programs', () => {
  it('carga el plan real: 3 carreras, 111 cursos en borrador y su malla', async () => {
    const plan = await loadPlan(REPO_SEEDS);
    const expectedLinks = plan.programs.reduce((n, p) => n + p.courses.length, 0);
    const r = await seedPrograms(plan);
    expect(r).toEqual({ coursesCreated: 111, programsCreated: 3, links: expectedLinks });
    expect(db.courses.size).toBe(111);
    expect([...db.courses.values()].every((c) => !c.published)).toBe(true);
    expect([...db.programs.values()].every((p) => !p.published)).toBe(true);
    expect(totalLinks()).toBe(expectedLinks);
  });

  it('corrido dos veces no duplica nada', async () => {
    const plan = await loadPlan(REPO_SEEDS);
    await seedPrograms(plan);
    const ids = [...db.courses.values()].map((c) => c.id);
    const links = totalLinks();
    const r2 = await seedPrograms(plan);
    expect(r2.coursesCreated).toBe(0);
    expect(r2.programsCreated).toBe(0);
    expect([...db.courses.values()].map((c) => c.id)).toEqual(ids);
    expect(db.programs.size).toBe(3);
    expect(totalLinks()).toBe(links);
  });

  it('no toca un curso existente (título ni estado)', async () => {
    db.courses.set('matematica-basica', { id: 'c-importado', title: 'Título editado', published: true });
    await seedPrograms(await loadPlan(REPO_SEEDS));
    expect(db.courses.get('matematica-basica')).toEqual({ id: 'c-importado', title: 'Título editado', published: true });
    const iae = db.programs.get('ingenieria-ia-empresa')!;
    expect(db.links.get(iae.id)!.has('c-importado')).toBe(true);
  });

  it('--publish publica las carreras; sin la bandera conservan su estado', async () => {
    const plan = await loadPlan(REPO_SEEDS);
    await seedPrograms(plan, true);
    expect([...db.programs.values()].every((p) => p.published)).toBe(true);
    await seedPrograms(plan);
    expect([...db.programs.values()].every((p) => p.published)).toBe(true);
    expect([...db.courses.values()].every((c) => !c.published)).toBe(true);
  });

  it('la malla sigue al plan: un curso quitado de una carrera sale de su malla (el curso queda)', async () => {
    const plan = await loadPlan(REPO_SEEDS);
    await seedPrograms(plan);
    const p0 = plan.programs[0];
    const removed = p0.courses[p0.courses.length - 1].slug;
    const trimmed: Plan = { ...plan, programs: [{ ...p0, courses: p0.courses.slice(0, -1) }, ...plan.programs.slice(1)] };
    await seedPrograms(trimmed);
    const id = db.courses.get(removed)!.id;
    expect(db.links.get(db.programs.get(p0.slug)!.id)!.has(id)).toBe(false);
    expect(db.courses.has(removed)).toBe(true);
  });

  it('error a mitad → nada escrito', async () => {
    const plan = await loadPlan(REPO_SEEDS);
    vi.mocked(withTransaction).mockImplementationOnce(async (fn: any) => {
      const work: Db = { courses: new Map(), programs: new Map(), links: new Map(), failOn: /INSERT INTO program_courses/ };
      return fn(fakeClient(work)); // la copia se descarta: db no cambia
    });
    await expect(seedPrograms(plan)).rejects.toThrow('fallo simulado');
    expect(db.courses.size).toBe(0);
    expect(db.programs.size).toBe(0);
  });

  it('un plan inválido aborta antes de tocar la BD', async () => {
    const dir = mkdtempSync(join(tmpdir(), 'seed-plan-'));
    cpSync(join(REPO_SEEDS, 'plan-piloto.mjs'), join(dir, 'plan-piloto.mjs'));
    const plan = JSON.parse(readFileSync(join(REPO_SEEDS, 'plan-piloto.json'), 'utf8'));
    plan.programs[0].courses.push({ ...plan.programs[0].courses[0] }); // curso y posición repetidos
    writeFileSync(join(dir, 'plan-piloto.json'), JSON.stringify(plan));
    await expect(loadPlan(dir)).rejects.toThrow(/inválido[\s\S]*repetid/);
    expect(withTransaction).not.toHaveBeenCalled();
  });

  it('invalida programs:* y courses:list:*', async () => {
    await invalidate(() => {});
    expect(vi.mocked(cacheInvalidate).mock.calls.map((c) => c[0])).toEqual(['programs:*', 'courses:list:*']);
  });
});
