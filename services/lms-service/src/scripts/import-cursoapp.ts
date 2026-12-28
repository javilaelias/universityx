// Importa un curso de infra/seeds/plan-piloto.json al LMS en 16 semanas (cambio cp2-importador-cursoapp).
//   npm run import:cursoapp -- --slug <curso del plan> [--replace]
//   npm run import:cursoapp -- --remove --slug <curso>
// Las clases revisadas salen de infra/seeds/clases/<curso>/clase-NN.json; las que faltan las genera cursoapp local
// (scripts/generar-clase-cursoapp.mjs) y quedan en ese mismo directorio para revisión. Nunca publica.
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import type { PoolClient } from 'pg';
import { z } from 'zod';
import { withTransaction } from '../db/postgres';
import { cacheInvalidate } from '../db/redis';

const ROOT = resolve(__dirname, '..', '..', '..', '..');
export const DEFAULTS = {
  seedsDir:   join(ROOT, 'infra', 'seeds'),
  generator:  join(ROOT, 'scripts', 'generar-clase-cursoapp.mjs'),
  figuresDir: resolve(ROOT, process.env.CURSOAPP_FIGURES_DIR || join('infra', 'media', 'figures')), // relativa = al repo
  mediaUrl:   process.env.MEDIA_EXTERNAL_URL || 'http://localhost:4008',
};

// Los .mjs del repo (generador, validador de figuras) se cargan con require() de ESM, nativo desde Node 22.12: funciona
// igual en tsx, en la salida de tsc (CommonJS) y en Vitest. tsc no los resuelve ni los compila (ruta calculada).
const loadEsm = async (path: string) => require(path);

const text = z.string().trim().min(1);
const quiz = z.array(z.object({
  question: text, explanation: text, options: z.array(text).length(4), correctOptionIndex: z.number().int().min(0).max(3),
})).length(3);
export const ClassSchema = z.object({
  class: z.number().int(), title: text, intro: text, status: z.string().optional(),
  sections: z.array(z.object({
    heading: text, content: text, application: text, practice: quiz,
    concepts: z.array(z.object({ concept: text, explanation: text, example: text })).min(3),
  })).min(3),
  quiz, conclusions: z.array(text).length(20),
});
export type Clase = z.infer<typeof ClassSchema>;
type Question = Clase['quiz'][number];

interface PlanCourse { slug: string; title: string; classes: string[] }
type Item =
  | { type: 'document' | 'assignment'; title: string; body: string }
  | { type: 'quiz'; title: string; questions: Question[] };
export interface Week { title: string; items: Item[] }

export interface Options {
  slug: string;
  replace?: boolean;
  seedsDir?: string;
  generator?: string;
  figuresDir?: string;
  mediaUrl?: string;
  fetchImpl?: typeof fetch;
  log?: (msg: string) => void;
}

// ── Contenido de cada semana ─────────────────────────────────────────────────

const reading = (c: Clase) => [c.intro, ...c.sections.flatMap((s, i) => [
  `## ${i + 1}. ${s.heading}`, s.content,
  ...s.concepts.flatMap((k) => [`### ${k.concept}`, k.explanation, `**Ejemplo.** ${k.example}`]),
  '### Aplicación', s.application,
])].join('\n\n');

const ideas = (c: Clase) => c.conclusions.map((t) => `- ${t}`).join('\n');

function syllabus(course: PlanCourse) {
  const week = (n: number) => `Clase ${n}. ${course.classes[n - 1]}`;
  return [
    `# Sílabo — ${course.title}`,
    'Curso de 16 semanas: 10 clases, un examen parcial, un proyecto aplicado en tres avances y un examen final.',
    '## Semanas',
    [
      '- Semana 1: sílabo',
      ...[1, 2, 3, 4, 5, 6].map((n) => `- Semana ${n + 1}: ${week(n)}`),
      '- Semana 8: examen parcial (clases 1 a 6)',
      ...[7, 8, 9, 10].map((n) => `- Semana ${n + 2}: ${week(n)}`),
      '- Semanas 13 a 15: proyecto aplicado',
      '- Semana 16: examen final (todo el curso)',
    ].join('\n'),
    '## Evaluación',
    'Cada clase cierra con una evaluación corta. El parcial cubre las clases 1 a 6 y el final, las 10. ' +
      'Para aprobar cada evaluación necesitas 60 %. El proyecto se entrega en tres avances.',
  ].join('\n\n');
}

const PROJECT = [
  ['Avance 1: el problema', 'Elige un problema real de tu entorno (trabajo, hogar, barrio o finanzas) y descríbelo en una página: qué pasa, a quién afecta y qué datos tienes.'],
  ['Avance 2: la solución', 'Resuelve el problema usando al menos tres temas del curso. Muestra cada paso y explica por qué elegiste ese camino.'],
  ['Entrega final', 'Entrega un informe de máximo cinco páginas: problema, solución, resultados y qué harías distinto. Cierra con lo que aprendiste.'],
];
const project = (course: PlanCourse, [title, task]: string[]) => [
  `# Proyecto aplicado — ${title}`, task,
  `Temas que puedes usar:\n${course.classes.map((t, i) => `- Clase ${i + 1}. ${t}`).join('\n')}`,
].join('\n\n');

/** Las 16 semanas del curso (design §16 semanas). El parcial y el final usan la práctica de los acápites. */
export function buildWeeks(course: PlanCourse, classes: Clase[]): Week[] {
  const classWeek = (c: Clase): Week => ({
    title: `Clase ${c.class}. ${c.title}`,
    items: [
      { type: 'document', title: 'Lectura', body: reading(c) },
      { type: 'document', title: 'Ideas clave', body: ideas(c) },
      { type: 'quiz', title: 'Evaluación de la clase', questions: c.quiz },
    ],
  });
  const midterm = classes.slice(0, 6).flatMap((c) => [c.sections[0].practice[0], c.sections[1].practice[0]]);
  const final = classes.map((c) => c.sections[2].practice[0]);
  return [
    { title: 'Sílabo', items: [{ type: 'document', title: 'Sílabo del curso', body: syllabus(course) }] },
    ...classes.slice(0, 6).map(classWeek),
    { title: 'Examen parcial', items: [{ type: 'quiz', title: 'Examen parcial (clases 1 a 6)', questions: midterm }] },
    ...classes.slice(6).map(classWeek),
    ...PROJECT.map((p, i) => ({ title: `Proyecto aplicado ${i + 1}`, items: [{ type: 'assignment' as const, title: p[0], body: project(course, p) }] })),
    { title: 'Examen final', items: [{ type: 'quiz', title: 'Examen final', questions: final }] },
  ];
}

// ── Figuras ──────────────────────────────────────────────────────────────────

const FIGURE_REF = /\]\((figuras\/[^)]*)\)/g;

/** Valida las figuras citadas, las copia con nombre por hash y reescribe sus rutas a la URL de media-service. */
export async function publishFigures(weeks: Week[], classes: Clase[], classDir: string, o: Required<Pick<Options, 'seedsDir' | 'figuresDir' | 'mediaUrl'>>) {
  const fig = await loadEsm(join(o.seedsDir, 'figuras.mjs'));
  const base = new URL(o.mediaUrl);
  if (!['http:', 'https:'].includes(base.protocol)) throw new Error('MEDIA_EXTERNAL_URL debe ser http(s)');
  for (const c of classes) {
    if (/figuras\//.test(JSON.stringify([c.quiz, c.sections.map((s) => s.practice)]))) {
      throw new Error(`clase ${c.class}: una pregunta cita una figura (solo la lectura y las ideas clave admiten figuras)`);
    }
  }
  const read = (p: string) => { const f = join(classDir, p); return existsSync(f) ? readFileSync(f, 'utf8') : null; };
  const urls = new Map<string, string>();
  for (const w of weeks) for (const it of w.items) {
    if (it.type === 'quiz') continue;
    const { cited, problems } = fig.figureProblems(it.body, read) as { cited: string[]; problems: string[] };
    if (problems.length) throw new Error(`figuras inválidas en "${w.title}":\n- ${problems.join('\n- ')}`);
    for (const p of cited) {
      if (urls.has(p)) continue;
      const svg = read(p) as string;
      const name = `${createHash('sha256').update(svg).digest('hex').slice(0, 16)}.svg`;
      mkdirSync(o.figuresDir, { recursive: true });
      const dest = join(o.figuresDir, name);
      if (!existsSync(dest)) writeFileSync(dest, svg);
      urls.set(p, new URL(`media/figures/${name}`, base.href.endsWith('/') ? base.href : `${base.href}/`).href);
    }
    it.body = it.body.replace(FIGURE_REF, (_m, p: string) => {
      const url = urls.get(p);
      if (!url) throw new Error(`"${w.title}": ${p} se enlaza sin ser una figura citada con ![alt](…)`);
      return `](${url})`;
    });
    if (it.body.includes('figuras/')) throw new Error(`"${w.title}": quedó una ruta figuras/ sin reescribir`);
  }
  return urls.size;
}

// ── Preparación (sin BD) ─────────────────────────────────────────────────────

export async function prepareCourse(o: Options) {
  const seedsDir = o.seedsDir ?? DEFAULTS.seedsDir;
  const log = o.log ?? console.log;
  const plan = JSON.parse(readFileSync(join(seedsDir, 'plan-piloto.json'), 'utf8')) as { courses: PlanCourse[] };
  const course = plan.courses.find((c) => c.slug === o.slug);
  if (!course || course.classes?.length !== 10) throw new Error(`"${o.slug}" no es un curso del plan con 10 clases`);
  const classDir = join(seedsDir, 'clases', course.slug);
  const fileOf = (n: number) => join(classDir, `clase-${String(n).padStart(2, '0')}`);

  const missing = course.classes.map((_, i) => i + 1).filter((n) => !existsSync(`${fileOf(n)}.json`));
  if (missing.length) {
    const gen = await loadEsm(o.generator ?? DEFAULTS.generator);
    const url = gen.cursoappUrl();
    await gen.checkAi(url, o.fetchImpl ?? fetch); // preflight: sin IA no se genera nada
    for (const n of missing) {
      log(`generando clase ${n} con cursoapp…`);
      const c = await gen.generateClass(course, n, { url, fetchImpl: o.fetchImpl ?? fetch, log });
      gen.writeGenerated(fileOf(n), c);
    }
  }

  const classes = course.classes.map((title, i) => {
    const raw = JSON.parse(readFileSync(`${fileOf(i + 1)}.json`, 'utf8'));
    const parsed = ClassSchema.safeParse(raw);
    if (!parsed.success) throw new Error(`clase ${i + 1}: ${parsed.error.issues.map((x) => `${x.path.join('.')} ${x.message}`).join('; ')}`);
    if (parsed.data.class !== i + 1) throw new Error(`clase ${i + 1}: el archivo dice clase ${parsed.data.class}`);
    return parsed.data;
  });
  const weeks = buildWeeks(course, classes);
  const figures = await publishFigures(weeks, classes, classDir, {
    seedsDir, figuresDir: o.figuresDir ?? DEFAULTS.figuresDir, mediaUrl: o.mediaUrl ?? DEFAULTS.mediaUrl,
  });
  const inReview = classes.filter((c) => c.status !== 'approved').map((c) => c.class);
  return { course, weeks, figures, inReview };
}

// ── Escritura (una transacción) ──────────────────────────────────────────────

interface CourseRow { id: string; is_published: boolean | null; source: string | null }

async function guard(client: PoolClient, course: CourseRow, action: string) {
  if (course.source !== 'cursoapp') throw new Error(`${action}: el curso no fue importado de cursoapp (source=${course.source ?? 'nulo'})`);
  if (course.is_published) throw new Error(`${action}: el curso está publicado; despublícalo antes`);
  const { rows } = await client.query<{ n: number }>(
    `SELECT ((SELECT COUNT(*) FROM progress p JOIN content_items ci ON ci.id = p.content_item_id
              JOIN modules m ON m.id = ci.module_id WHERE m.course_id = $1)
           + (SELECT COUNT(*) FROM offline_downloads d JOIN content_items ci ON ci.id = d.content_item_id
              JOIN modules m ON m.id = ci.module_id WHERE m.course_id = $1)
           + (SELECT COUNT(*) FROM quiz_attempts a JOIN content_items ci ON ci.id = a.content_item_id
              JOIN modules m ON m.id = ci.module_id WHERE m.course_id = $1))::int AS n`,
    [course.id],
  );
  if (rows[0].n > 0) throw new Error(`${action}: el curso tiene progreso, descargas o intentos de alumnos (${rows[0].n}); no se borra`);
}

const moduleCount = async (client: PoolClient, id: string) =>
  (await client.query<{ n: number }>('SELECT COUNT(*)::int AS n FROM modules WHERE course_id = $1', [id])).rows[0].n;

async function insertQuestions(client: PoolClient, quizId: string, questions: Question[]) {
  for (const [qi, q] of questions.entries()) {
    const { rows: [qq] } = await client.query<{ id: string }>(
      'INSERT INTO quiz_questions (quiz_id, text, explanation, position) VALUES ($1, $2, $3, $4) RETURNING id',
      [quizId, q.question, q.explanation, qi + 1],
    );
    for (const [oi, opt] of q.options.entries()) {
      await client.query(
        'INSERT INTO quiz_options (question_id, text, is_correct, position) VALUES ($1, $2, $3, $4)',
        [qq.id, opt, oi === q.correctOptionIndex, oi + 1],
      );
    }
  }
}

export async function writeCourse(course: PlanCourse, weeks: Week[], replace = false): Promise<string> {
  return withTransaction(async (client) => {
    let { rows: [row] } = await client.query<CourseRow>(
      'SELECT id, is_published, source FROM courses WHERE slug = $1 FOR UPDATE', [course.slug],
    );
    if (!row) {
      ({ rows: [row] } = await client.query<CourseRow>(
        `INSERT INTO courses (title, slug, is_published, source) VALUES ($1, $2, false, 'cursoapp')
         RETURNING id, is_published, source`, [course.title, course.slug],
      ));
    }
    if (row.is_published) throw new Error(`"${course.slug}" está publicado; el importador nunca escribe en un curso publicado`);
    if (await moduleCount(client, row.id) > 0) {
      if (!replace) throw new Error(`"${course.slug}" ya tiene módulos; usa --replace para reemplazarlos`);
      await guard(client, row, '--replace');
      await client.query('DELETE FROM modules WHERE course_id = $1', [row.id]);
    }
    for (const [wi, w] of weeks.entries()) {
      const { rows: [mod] } = await client.query<{ id: string }>(
        'INSERT INTO modules (course_id, title, position) VALUES ($1, $2, $3) RETURNING id', [row.id, `Semana ${wi + 1}: ${w.title}`, wi + 1],
      );
      for (const [ii, it] of w.items.entries()) {
        const { rows: [ci] } = await client.query<{ id: string }>(
          'INSERT INTO content_items (module_id, type, title, position, body_markdown) VALUES ($1, $2, $3, $4, $5) RETURNING id',
          [mod.id, it.type, it.title, ii + 1, it.type === 'quiz' ? null : it.body],
        );
        if (it.type === 'quiz') {
          const { rows: [qz] } = await client.query<{ id: string }>(
            'INSERT INTO quizzes (content_item_id, passing_score) VALUES ($1, 60) RETURNING id', [ci.id],
          );
          await insertQuestions(client, qz.id, it.questions);
        }
      }
    }
    await client.query(`UPDATE courses SET source = 'cursoapp', updated_at = NOW() WHERE id = $1`, [row.id]);
    return row.id;
  });
}

/** Reversa: borra los módulos de un curso importado; la fila del curso queda (vuelve a coming_soon). */
export async function removeCourse(slug: string): Promise<string> {
  return withTransaction(async (client) => {
    const { rows: [row] } = await client.query<CourseRow>(
      'SELECT id, is_published, source FROM courses WHERE slug = $1 FOR UPDATE', [slug],
    );
    if (!row) throw new Error(`no existe el curso "${slug}"`);
    await guard(client, row, '--remove');
    await client.query('DELETE FROM modules WHERE course_id = $1', [row.id]);
    await client.query('UPDATE courses SET source = NULL, updated_at = NOW() WHERE id = $1', [row.id]);
    return row.id;
  });
}

export async function invalidate(courseId: string, log: (m: string) => void = console.log) {
  try {
    for (const key of [`course:${courseId}`, 'courses:list:*', 'programs:*']) await cacheInvalidate(key);
  } catch (e) {
    log(`AVISO: no se pudo invalidar la caché (${(e as Error).message}); expira sola en CACHE_TTL_SEC`);
  }
}

// ── CLI ──────────────────────────────────────────────────────────────────────

async function main() {
  const argv = process.argv.slice(2);
  const arg = (n: string) => { const i = argv.indexOf(`--${n}`); return i < 0 ? undefined : argv[i + 1]; };
  const slug = arg('slug');
  if (!slug) throw new Error('uso: --slug <curso del plan> [--replace] | --remove --slug <curso>');
  let courseId: string;
  if (argv.includes('--remove')) {
    courseId = await removeCourse(slug);
    console.log(`"${slug}": módulos borrados; el curso vuelve a coming_soon`);
  } else {
    const { course, weeks, figures, inReview } = await prepareCourse({ slug, replace: argv.includes('--replace') });
    courseId = await writeCourse(course, weeks, argv.includes('--replace'));
    console.log(`"${slug}": 16 semanas importadas (sin publicar), ${figures} figuras`);
    if (inReview.length) console.log(`clases aún en revisión: ${inReview.join(', ')}`);
  }
  const { connectRedis, getRedis } = await import('../db/redis');
  try {
    // node-redis reintenta conectar sin fin: si no conecta en 5 s se avisa y el proceso sale igual (ver process.exit).
    await Promise.race([connectRedis(), new Promise((_r, rej) => setTimeout(() => rej(new Error('sin conexión en 5 s')), 5000))]);
    await invalidate(courseId);
    await getRedis().quit();
  } catch (e) {
    console.log(`AVISO: Redis no disponible (${(e as Error).message}); la caché expira sola en CACHE_TTL_SEC`);
  }
}

if (require.main === module) {
  main()
    .catch((e) => { console.error(`ERROR: ${(e as Error).message}`); process.exitCode = 1; })
    .finally(async () => {
      const { pool } = await import('../db/postgres');
      await pool.end().catch(() => {});
      process.exit(); // un cliente Redis que sigue reintentando no deja terminar al proceso
    });
}
