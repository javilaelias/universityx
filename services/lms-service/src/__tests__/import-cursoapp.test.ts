import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

vi.mock('../db/postgres', () => ({ pool: { query: vi.fn() }, query: vi.fn(), withTransaction: vi.fn() }));
vi.mock('../db/redis', () => ({ cacheInvalidate: vi.fn().mockResolvedValue(undefined) }));

import { withTransaction } from '../db/postgres';
import { cacheInvalidate } from '../db/redis';
import { DEFAULTS, invalidate, prepareCourse, removeCourse, writeCourse } from '../scripts/import-cursoapp';

const REPO_SEEDS = resolve(__dirname, '..', '..', '..', '..', 'infra', 'seeds');
const CLASS_1 = join(REPO_SEEDS, 'clases', 'matematica-basica');

// ── BD simulada: registra cada consulta; la transacción hace ROLLBACK si fn falla ─────────────
interface Db { course?: { id: string; is_published: boolean; source: string | null }; modules: number; activity: number; failOn?: RegExp }
let db: Db;
let sql: { text: string; params: unknown[] }[];
let committed: boolean;
let seq = 0;

function fakeClient() {
  return {
    query: vi.fn(async (text: string, params: unknown[] = []) => {
      sql.push({ text, params });
      if (db.failOn?.test(text)) throw new Error('fallo simulado');
      if (/FROM courses WHERE slug/.test(text)) return { rows: db.course ? [db.course] : [] };
      if (/INSERT INTO courses/.test(text)) { db.course = { id: 'c-new', is_published: false, source: 'cursoapp' }; return { rows: [db.course] }; }
      if (/COUNT\(\*\)::int AS n FROM modules/.test(text)) return { rows: [{ n: db.modules }] };
      if (/FROM progress/.test(text)) return { rows: [{ n: db.activity }] };
      if (/RETURNING id/.test(text)) return { rows: [{ id: `id-${++seq}` }] };
      return { rows: [] };
    }),
  };
}

// ── cursoapp simulado ─────────────────────────────────────────────────────────────────────────
const quiz = (tag: string) => Array.from({ length: 3 }, (_, i) => ({
  id: i, question: `${tag} pregunta ${i + 1}`, options: ['o1', 'o2', 'o3', 'o4'], correctOptionIndex: 2, explanation: 'porque sí',
}));
const RESPONSES: Record<string, unknown> = {
  'generate-pillars': { pillars: [{ journeyPillarId: 'j-1', title: 'ignorado' }] },
  'generate-pillar-deepdive': { deepDive: { introMarkdown: 'Intro generada', sections: [1, 2, 3].map((i) => ({ heading: `${i}. Acápite ${i}`, content: `Contenido ${i}` })) } },
  'explain-objective': { practicalExample: 'Ejemplo práctico', keyConcepts: [1, 2, 3].map((i) => ({ concept: `C${i}`, explanation: 'E', example: 'X' })) },
  'generate-objective-quiz': { quiz: quiz('práctica') },
  'generate-pillar-quiz': { quiz: quiz('evaluación') },
  'generate-pillar-conclusions': { conclusions: Array.from({ length: 20 }, (_, i) => ({ text: `Idea ${i + 1}` })) },
};
function cursoapp(opts: { ai?: boolean; throttleOnce?: string } = {}) {
  const calls: string[] = [];
  let throttled = false;
  const fetchImpl = vi.fn(async (url: URL | string) => {
    const path = new URL(String(url)).pathname;
    calls.push(path);
    if (path === '/api/health') return Response.json({ aiConfigured: opts.ai ?? true });
    if (path === '/api/auth/login') return new Response('{}', { headers: { 'set-cookie': 'sid=abc; HttpOnly' } });
    const endpoint = path.replace('/api/', '');
    if (endpoint === opts.throttleOnce && !throttled) {
      throttled = true;
      return new Response('{}', { status: 429, headers: { 'retry-after': '0' } });
    }
    return Response.json(RESPONSES[endpoint]);
  });
  return { fetchImpl: fetchImpl as unknown as typeof fetch, calls };
}

// ── Semillas temporales: plan con un curso; la clase 1 es la real (con figuras), las otras se generan ──
let seeds: string;
let figuresDir: string;
const TITLES = Array.from({ length: 10 }, (_, i) => `Tema ${i + 1}`);

function makeSeeds(withAllClasses = false) {
  seeds = mkdtempSync(join(tmpdir(), 'ux-import-'));
  figuresDir = join(seeds, 'media');
  writeFileSync(join(seeds, 'plan-piloto.json'), JSON.stringify({ courses: [{ slug: 'mb', title: 'Matemática Básica', classes: TITLES }] }));
  cpSync(join(REPO_SEEDS, 'figuras.mjs'), join(seeds, 'figuras.mjs'));
  const dir = join(seeds, 'clases', 'mb');
  mkdirSync(dir, { recursive: true });
  cpSync(join(CLASS_1, 'figuras'), join(dir, 'figuras'), { recursive: true });
  cpSync(join(CLASS_1, 'clase-01.json'), join(dir, 'clase-01.json'));
  if (withAllClasses) {
    const base = JSON.parse(readFileSync(join(CLASS_1, 'clase-01.json'), 'utf8'));
    for (let n = 2; n <= 10; n++) {
      writeFileSync(join(dir, `clase-${String(n).padStart(2, '0')}.json`), JSON.stringify({ ...base, class: n, status: 'approved', intro: 'Sin figuras', sections: base.sections.map((s: any) => ({ ...s, content: 'Texto', concepts: s.concepts.map((k: any) => ({ ...k, explanation: 'E' })) })) }));
    }
  }
}
const opts = (extra: object = {}) => ({ slug: 'mb', seedsDir: seeds, figuresDir, mediaUrl: 'http://media.test:4008', log: () => {}, ...extra });

beforeEach(() => {
  vi.clearAllMocks();
  process.env.CURSOAPP_PACE_MS = '0';
  db = { modules: 0, activity: 0 };
  sql = [];
  committed = false;
  vi.mocked(withTransaction).mockImplementation(async (fn: any) => {
    sql.push({ text: 'BEGIN', params: [] });
    try { const r = await fn(fakeClient()); sql.push({ text: 'COMMIT', params: [] }); committed = true; return r; }
    catch (e) { sql.push({ text: 'ROLLBACK', params: [] }); throw e; }
  });
});
afterEach(() => { if (seeds) rmSync(seeds, { recursive: true, force: true }); });

const inserts = (re: RegExp) => sql.filter((q) => re.test(q.text));

describe('import:cursoapp — preparación con cursoapp simulado', () => {
  it('genera las clases que faltan, las deja para revisión y arma 16 semanas en orden', async () => {
    makeSeeds();
    const app = cursoapp();
    const { weeks, figures, inReview } = await prepareCourse(opts({ fetchImpl: app.fetchImpl }));
    expect(weeks).toHaveLength(16);
    expect(weeks.map((w) => w.title)).toEqual([
      'Sílabo', ...TITLES.slice(0, 6).map((t, i) => expect.stringContaining(`Clase ${i + 1}.`)), 'Examen parcial',
      ...TITLES.slice(6).map((t, i) => expect.stringContaining(`Clase ${i + 7}.`)),
      'Proyecto aplicado 1', 'Proyecto aplicado 2', 'Proyecto aplicado 3', 'Examen final',
    ]);
    // la clase 1 sale del archivo revisado (no se regenera); las 2–10, de cursoapp, escritas en semillas
    expect(app.calls.filter((c) => c === '/api/generate-pillars')).toHaveLength(9);
    expect(existsSync(join(seeds, 'clases', 'mb', 'clase-10.json'))).toBe(true);
    expect(existsSync(join(seeds, 'clases', 'mb', 'clase-10.md'))).toBe(true);
    expect(inReview).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    // parcial: práctica[0] de los acápites 1 y 2 de las clases 1–6; final: práctica[0] del acápite 3 de las 10
    const q = (w: number) => (weeks[w].items[0] as any).questions;
    expect(q(7)).toHaveLength(12);
    expect(q(15)).toHaveLength(10);
    expect(q(15).some((x: any) => q(7).includes(x))).toBe(false);
    expect(figures).toBe(4);
  });

  it('reescribe las figuras a media-service, las copia por hash y no deja rutas figuras/', async () => {
    makeSeeds(true);
    const { weeks } = await prepareCourse(opts());
    const bodies = weeks.flatMap((w) => w.items).map((i: any) => i.body ?? '').join('\n');
    expect(bodies).not.toContain('figuras/');
    const urls = [...bodies.matchAll(/\((http:\/\/media\.test:4008\/media\/figures\/([a-f0-9]{16})\.svg)\)/g)];
    expect(new Set(urls.map((u) => u[2])).size).toBe(4);
    expect(readdirSync(figuresDir).sort()).toEqual([...new Set(urls.map((u) => `${u[2]}.svg`))].sort());
  });

  it('aborta antes de generar si cursoapp no tiene IA (aiConfigured=false)', async () => {
    makeSeeds();
    const app = cursoapp({ ai: false });
    await expect(prepareCourse(opts({ fetchImpl: app.fetchImpl }))).rejects.toThrow(/sin IA/);
    expect(app.calls).toEqual(['/api/health']);
    expect(existsSync(join(seeds, 'clases', 'mb', 'clase-02.json'))).toBe(false);
  });

  it('ante 429 respeta Retry-After y reintenta una vez', async () => {
    makeSeeds();
    const app = cursoapp({ throttleOnce: 'generate-pillar-deepdive' });
    await prepareCourse(opts({ fetchImpl: app.fetchImpl }));
    expect(app.calls.filter((c) => c === '/api/generate-pillar-deepdive')).toHaveLength(10); // 9 + 1 reintento
  });

  it('aborta si una figura citada no existe o no pasa la lista blanca', async () => {
    makeSeeds(true);
    rmSync(join(seeds, 'clases', 'mb', 'figuras', 'clase-01-recta.svg'));
    await expect(prepareCourse(opts())).rejects.toThrow(/clase-01-recta\.svg: no existe/);
    writeFileSync(join(seeds, 'clases', 'mb', 'figuras', 'clase-01-recta.svg'), '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1 1"><title>t</title><script>alert(1)</script></svg>');
    await expect(prepareCourse(opts())).rejects.toThrow(/elemento no permitido: script/);
    const f = join(seeds, 'clases', 'mb', 'clase-02.json');
    writeFileSync(f, JSON.stringify({ ...JSON.parse(readFileSync(f, 'utf8')), intro: 'Mira [esto](figuras/clase-02-otra.svg)' }));
    cpSync(join(CLASS_1, 'figuras', 'clase-01-recta.svg'), join(seeds, 'clases', 'mb', 'figuras', 'clase-01-recta.svg'));
    await expect(prepareCourse(opts())).rejects.toThrow(/se enlaza sin ser una figura/);
  });

  it('valida cada clase con zod', async () => {
    makeSeeds(true);
    const f = join(seeds, 'clases', 'mb', 'clase-05.json');
    writeFileSync(f, JSON.stringify({ ...JSON.parse(readFileSync(f, 'utf8')), conclusions: ['una'] }));
    await expect(prepareCourse(opts())).rejects.toThrow(/clase 5: conclusions/);
  });
});

describe('import:cursoapp — escritura en una transacción', () => {
  async function prepared() { makeSeeds(true); return prepareCourse(opts()); }

  it('escribe 16 módulos en orden, quizzes con la opción correcta y nunca publica', async () => {
    const { course, weeks } = await prepared();
    db.course = { id: 'c-1', is_published: false, source: null };
    await writeCourse(course, weeks);
    expect(committed).toBe(true);
    expect(inserts(/INSERT INTO modules/).map((q) => q.params[2])).toEqual(Array.from({ length: 16 }, (_, i) => i + 1));
    const opts4 = inserts(/INSERT INTO quiz_options/);
    expect(opts4.length % 4).toBe(0);
    expect(opts4.filter((q) => q.params[2] === true)).toHaveLength(opts4.length / 4);
    expect(inserts(/INSERT INTO quizzes/)).toHaveLength(12); // 10 clases + parcial + final
    expect(inserts(/INSERT INTO quiz_questions/).every((q) => q.params[2])).toBe(true); // con explanation
    expect(sql.some((q) => /is_published\s*=\s*true/.test(q.text))).toBe(false);
    expect(inserts(/UPDATE courses SET source = 'cursoapp'/)).toHaveLength(1);
  });

  it('crea el curso si no existe, sin publicar', async () => {
    const { course, weeks } = await prepared();
    expect(await writeCourse(course, weeks)).toBe('c-new');
    expect(inserts(/INSERT INTO courses/)[0].text).toMatch(/false, 'cursoapp'/);
  });

  it('aborta sin --replace si el curso ya tiene módulos', async () => {
    const { course, weeks } = await prepared();
    db.course = { id: 'c-1', is_published: false, source: 'cursoapp' };
    db.modules = 16;
    await expect(writeCourse(course, weeks)).rejects.toThrow(/--replace/);
    expect(inserts(/DELETE|INSERT/)).toHaveLength(0);
  });

  it('--replace aborta si hay progreso de alumnos, si el curso no es de cursoapp o si está publicado', async () => {
    const { course, weeks } = await prepared();
    db.modules = 16;
    db.course = { id: 'c-1', is_published: false, source: 'cursoapp' };
    db.activity = 3;
    await expect(writeCourse(course, weeks, true)).rejects.toThrow(/progreso/);
    db.activity = 0;
    db.course = { id: 'c-1', is_published: false, source: null };
    await expect(writeCourse(course, weeks, true)).rejects.toThrow(/no fue importado/);
    db.course = { id: 'c-1', is_published: true, source: 'cursoapp' };
    await expect(writeCourse(course, weeks, true)).rejects.toThrow(/publicado/);
    expect(inserts(/DELETE|INSERT/)).toHaveLength(0);
    db.course = { id: 'c-1', is_published: false, source: 'cursoapp' };
    await writeCourse(course, weeks, true);
    expect(inserts(/DELETE FROM modules/)).toHaveLength(1);
  });

  it('un error a mitad deshace todo (ROLLBACK) y no invalida la caché', async () => {
    const { course, weeks } = await prepared();
    db.failOn = /INSERT INTO quiz_options/;
    await expect(writeCourse(course, weeks)).rejects.toThrow(/fallo simulado/);
    expect(sql.at(-1)?.text).toBe('ROLLBACK');
    expect(committed).toBe(false);
    expect(cacheInvalidate).not.toHaveBeenCalled();
  });

  it('--remove borra los módulos y deja el curso (coming_soon); con progreso o sin source cursoapp, aborta', async () => {
    db.course = { id: 'c-1', is_published: false, source: 'cursoapp' };
    expect(await removeCourse('mb')).toBe('c-1');
    expect(inserts(/DELETE FROM modules/)).toHaveLength(1);
    expect(inserts(/DELETE FROM courses/)).toHaveLength(0);
    expect(inserts(/UPDATE courses SET source = NULL/)).toHaveLength(1);
    sql = [];
    db.activity = 1;
    await expect(removeCourse('mb')).rejects.toThrow(/progreso/);
    db.activity = 0;
    db.course = { id: 'c-1', is_published: false, source: null };
    await expect(removeCourse('mb')).rejects.toThrow(/no fue importado/);
    expect(inserts(/DELETE/)).toHaveLength(0);
  });

  it('invalida course:<id>, courses:list:* y programs:*', async () => {
    await invalidate('c-1', () => {});
    expect(vi.mocked(cacheInvalidate).mock.calls.map((c) => c[0])).toEqual(['course:c-1', 'courses:list:*', 'programs:*']);
  });

  it('las rutas por defecto se resuelven desde el script, no desde el cwd', () => {
    expect(DEFAULTS.seedsDir).toBe(REPO_SEEDS);
  });
});
