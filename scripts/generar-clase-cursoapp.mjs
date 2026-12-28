// Genera UNA clase del plan con la API de cursoapp local. El importador al LMS es CP2, no este script.
//   node scripts/generar-clase-cursoapp.mjs --course matematica-basica --class 1 [--force | --render]
import { existsSync, mkdirSync, readFileSync, realpathSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const seeds = join(dirname(fileURLToPath(import.meta.url)), '..', 'infra', 'seeds');

// cursoapp devuelve su respaldo con la misma forma y sin marca: se reconoce por frases de sus getFallback*.
// Solo se buscan en los campos que la clase usa (un `summary` real puede empezar igual que el de respaldo).
const FALLBACK = [
  'Profundización sobre "', 'hace falta entender sus principios base', 'Podrás tomar este concepto e integrarlo',
  'Aplicación directa de ', '¿Cuál es el primer paso al aplicar "', '¿Cuál es uno de los objetivos principales de "',
  'Conclusión 1: repasa y aplica',
];
// La clase pide notación en texto plano: LaTeX en la respuesta significa que el modelo ignoró las reglas.
export const LATEX = /\\(frac|sqrt|cdot|times|in|subset|mathbb|le|ge|neq|pi|left|right)\b|\$[^$\n]+\$/;

const isText = (v) => typeof v === 'string' && v.trim().length > 0;
const isQuiz = (q) => Array.isArray(q) && q.length === 3 && q.every((x) =>
  isText(x.question) && isText(x.explanation) && Array.isArray(x.options) && x.options.length === 4 &&
  x.options.every(isText) && Number.isInteger(x.correctOptionIndex) && x.correctOptionIndex >= 0 && x.correctOptionIndex < 4);

// Cada endpoint: qué parte de la respuesta se usa (recortada a lo que pide la clase) y si tiene la forma esperada.
const ENDPOINTS = {
  'generate-pillars': { pick: (r) => ({ pillars: r.pillars }), ok: (r) => isText(r.pillars?.[0]?.journeyPillarId) },
  'generate-pillar-deepdive': {
    pick: (r) => ({ deepDive: r.deepDive }),
    ok: (r) => isText(r.deepDive?.introMarkdown) && r.deepDive.sections?.length >= 3 &&
      r.deepDive.sections.every((s) => isText(s.heading) && isText(s.content)),
  },
  'explain-objective': {
    pick: (r) => ({ keyConcepts: r.keyConcepts, practicalExample: r.practicalExample }),
    ok: (r) => isText(r.practicalExample) && r.keyConcepts?.length >= 3 &&
      r.keyConcepts.every((k) => isText(k.concept) && isText(k.explanation) && isText(k.example)),
  },
  'generate-objective-quiz': { pick: (r) => ({ quiz: r.quiz?.slice(0, 3) }), ok: (r) => isQuiz(r.quiz) },
  'generate-pillar-quiz': { pick: (r) => ({ quiz: r.quiz?.slice(0, 3) }), ok: (r) => isQuiz(r.quiz) },
  'generate-pillar-conclusions': {
    pick: (r) => ({ conclusions: r.conclusions?.slice(0, 20) }),
    ok: (r) => r.conclusions?.length === 20 && r.conclusions.every((c) => isText(c.text)),
  },
};

export class ShapeError extends Error {}

export function checkResponse(endpoint, body) {
  if (body?._source === 'ollama') throw new Error(`${endpoint}: respondió Ollama, no Gemini`);
  const { pick, ok } = ENDPOINTS[endpoint];
  const used = pick(body ?? {});
  // De los pilares de cursoapp solo se usa el id: su respaldo no llega a la clase.
  if (endpoint !== 'generate-pillars') {
    const raw = JSON.stringify(used).replaceAll('\\"', '"');
    if (FALLBACK.some((f) => raw.includes(f))) throw new Error(`${endpoint}: contenido de respaldo`);
    if (LATEX.test(JSON.stringify(used).replaceAll('\\\\', '\\'))) throw new ShapeError(`${endpoint}: notación LaTeX`);
  }
  if (!ok(used)) throw new ShapeError(`${endpoint}: respuesta con forma inválida`);
  return used;
}

/** Errores de una clase ya armada (también tras corregirla a mano); vacío = se puede escribir. */
export function validateClass(c) {
  const errors = [];
  if (!isText(c?.title) || !isText(c?.intro)) errors.push('falta título o introducción');
  if (!Array.isArray(c?.sections) || c.sections.length < 3) errors.push('menos de 3 acápites');
  (c?.sections ?? []).forEach((s, i) => {
    if (![s.heading, s.content, s.application].every(isText)) errors.push(`acápite ${i + 1}: texto vacío`);
    if (!(s.concepts?.length >= 3) || !s.concepts.every((k) => [k.concept, k.explanation, k.example].every(isText))) {
      errors.push(`acápite ${i + 1}: conceptos incompletos`);
    }
    if (!isQuiz(s.practice)) errors.push(`acápite ${i + 1}: práctica inválida`);
  });
  if (!isQuiz(c?.quiz)) errors.push('evaluación inválida');
  if (c?.conclusions?.length !== 20 || !c.conclusions.every(isText)) errors.push('se esperan 20 ideas clave');
  return errors;
}

export function renderClass(c) {
  const quiz = (qs) => qs.map((q, i) =>
    `${i + 1}. ${q.question}\n${q.options.map((o, j) => `   - ${'ABCD'[j]}) ${o}`).join('\n')}`).join('\n\n');
  const keys = (qs) => qs.map((q, i) => `${i + 1}. **${'ABCD'[q.correctOptionIndex]}** — ${q.explanation}`).join('\n');
  const out = [
    `# Clase ${c.class}. ${c.title}`,
    `**Curso:** ${c.course_title} · **Estado:** ${c.status === 'approved' ? 'aprobada' : 'en revisión'}`,
    '## Objetivos', c.sections.map((s) => `- ${s.heading}`).join('\n'),
    '## Introducción', c.intro,
  ];
  c.sections.forEach((s, i) => {
    out.push(`## ${i + 1}. ${s.heading}`, s.content);
    for (const k of s.concepts) out.push(`### ${k.concept}`, k.explanation, `**Ejemplo.** ${k.example}`);
    out.push('### Aplicación', s.application, '### Práctica', quiz(s.practice));
  });
  out.push('## Evaluación de la clase', quiz(c.quiz), '## Ideas clave', c.conclusions.map((t) => `- ${t}`).join('\n'), '## Soluciones');
  c.sections.forEach((s, i) => out.push(`### Práctica ${i + 1}`, keys(s.practice)));
  out.push('### Evaluación', keys(c.quiz));
  return out.join('\n\n') + '\n';
}

export function writeClass(base, c) {
  const errors = validateClass(c);
  if (errors.length) throw new Error(`clase inválida, no se escribe:\n- ${errors.join('\n- ')}`);
  mkdirSync(dirname(base), { recursive: true });
  writeFileSync(`${base}.md`, renderClass(c));
}

/** Escribe la clase generada (.md y .json) para revisión. */
export function writeGenerated(base, c) {
  writeClass(base, c);
  writeFileSync(`${base}.json`, JSON.stringify(c, null, 2) + '\n');
}

export const classBase = (slug, n) => join(seeds, 'clases', slug, `clase-${String(n).padStart(2, '0')}`);
export const loadPlan = () => JSON.parse(readFileSync(join(seeds, 'plan-piloto.json'), 'utf8'));

/** cursoapp local: solo localhost. */
export function cursoappUrl() {
  const url = new URL(process.env.CURSOAPP_URL || 'http://localhost:3020');
  if (!['localhost', '127.0.0.1'].includes(url.hostname)) throw new Error('CURSOAPP_URL debe ser localhost');
  return url;
}

// cursoapp admite 20 pedidos por minuto por IP (el login cuenta): cada llamada reserva su turno, CURSOAPP_PACE_MS
// después del anterior. La reserva es síncrona, así que también serializa las que salen juntas con Promise.all.
let nextSlot = 0;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function turn() {
  const pace = Number(process.env.CURSOAPP_PACE_MS ?? 3500);
  const now = Date.now();
  const at = Math.max(now, nextSlot);
  nextSlot = at + pace;
  if (at > now) await sleep(at - now);
}

/** fetch con turno y una espera por 429 (Retry-After); ese reintento no gasta el de forma inválida. */
// El timeout se crea en cada intento, después del turno: la espera en cola y el Retry-After no lo consumen.
async function paced(url, init, fetchImpl, timeoutMs, stop) {
  const attempt = async () => {
    await turn();
    const timeout = AbortSignal.timeout(timeoutMs);
    return fetchImpl(url, { ...init, redirect: 'error', signal: stop ? AbortSignal.any([stop, timeout]) : timeout });
  };
  let res = await attempt();
  if (res.status === 429) {
    const wait = Number(res.headers.get('retry-after') ?? NaN);
    await sleep((Number.isFinite(wait) && wait >= 0 ? Math.min(wait, 300) : 60) * 1000);
    res = await attempt();
  }
  return res;
}

/** Preflight: aborta si cursoapp no tiene IA (su respaldo tiene la misma forma y sin marca). */
export async function checkAi(url = cursoappUrl(), fetchImpl = fetch) {
  const res = await paced(new URL('/api/health', url), {}, fetchImpl, 10_000);
  const health = res.ok ? await res.json() : {};
  if (!health.aiConfigured) throw new Error('cursoapp sin IA configurada');
}

/** Genera la clase n del curso del plan con cursoapp; devuelve el objeto de clase (no escribe). */
export async function generateClass(course, n, { url = cursoappUrl(), fetchImpl = fetch, log = console.log } = {}) {
  const title = course?.classes?.[n - 1];
  if (!title) throw new Error(`el curso no tiene clase ${n}`);
  await checkAi(url, fetchImpl);

  const login = await paced(new URL('/api/auth/login', url), {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: process.env.CURSOAPP_SERVICE_EMAIL, password: process.env.CURSOAPP_SERVICE_PASSWORD }),
  }, fetchImpl, 20_000);
  if (!login.ok) throw new Error(`login en cursoapp: ${login.status}`);
  const Cookie = login.headers.getSetCookie().map((c) => c.split(';')[0]).join('; ');

  // Si una llamada falla, se cancelan las que siguen en vuelo: no se gasta IA en una clase que no se va a escribir.
  const stop = new AbortController();
  const call = async (endpoint, body, shapeRetry = true) => {
    const res = await paced(new URL(`/api/${endpoint}`, url), {
      method: 'POST', headers: { 'Content-Type': 'application/json', Cookie },
      body: JSON.stringify({ avatarId: 'didactico', ...body }),
    }, fetchImpl, 180_000, stop.signal);
    if (!res.ok) throw new Error(`${endpoint}: HTTP ${res.status}`);
    try {
      const json = checkResponse(endpoint, await res.json());
      log(`ok ${endpoint}`);
      return json;
    } catch (e) {
      // Una forma inválida suele ser azar del modelo: se pide una vez más. El respaldo no se reintenta.
      if (e instanceof ShapeError && shapeRetry) {
        log(`reintento ${endpoint}: ${e.message}`);
        return call(endpoint, body, false);
      }
      throw e;
    }
  };

  const centralTopic = course.title;
  const others = course.classes.filter((t) => t !== title).join('; ');
  const scope = `Clase ${n} de 10 del curso universitario "${course.title}". ` +
    'Debe enseñar el tema completo, con definiciones precisas y ejemplos resueltos paso a paso. ' +
    `No desarrollar los temas de las otras clases: ${others}. ` +
    'Escribir la notación matemática en texto plano con símbolos Unicode, sin LaTeX ni signos de dólar. Tratar al estudiante de tú';
  const pillar = { id: `c${n}`, title, description: scope };

  try {
    const { pillars } = await call('generate-pillars', { centralTopic });
    const { deepDive } = await call('generate-pillar-deepdive', { centralTopic, pillar });
    const [quiz, closing, ...sections] = await Promise.all([
      call('generate-pillar-quiz', { centralTopic, pillar, attemptNumber: 1 }),
      // El prompt de conclusiones no lee pillar.description: el alcance viaja en centralTopic.
      call('generate-pillar-conclusions', {
        centralTopic: `${course.title}. ${scope}`, pillar, lesson: { title, format: 'Masterclass' },
        journeyPillarId: pillars[0].journeyPillarId,
      }),
      ...deepDive.sections.map(async (s) => {
        const body = { topic: `${course.title}. ${scope}`, pillarTitle: title, objective: s.heading };
        const [detail, practice] = await Promise.all([call('explain-objective', body), call('generate-objective-quiz', body)]);
        return {
          heading: s.heading.replace(/^\d+[.)]\s*/, ''), content: s.content, concepts: detail.keyConcepts,
          application: detail.practicalExample, practice: practice.quiz,
        };
      }),
    ]);
    return {
      course: course.slug, course_title: course.title, class: n, title, status: 'in_review', source: 'cursoapp', review: [],
      intro: deepDive.introMarkdown, sections, quiz: quiz.quiz, conclusions: closing.conclusions.map((c) => c.text),
    };
  } catch (e) {
    stop.abort();
    throw e;
  }
}

async function main() {
  const arg = (n) => { const i = process.argv.indexOf(`--${n}`); return i < 0 ? undefined : process.argv[i + 1]; };
  const flag = (n) => process.argv.includes(`--${n}`);
  const course = loadPlan().courses.find((c) => c.slug === arg('course'));
  const n = Number(arg('class'));
  if (!course?.classes[n - 1]) throw new Error('uso: --course <slug del plan> --class <1-10> [--force | --render]');

  const base = classBase(course.slug, n);
  if (flag('render')) {
    writeClass(base, JSON.parse(readFileSync(`${base}.json`, 'utf8')));
    return;
  }
  if (existsSync(`${base}.json`) && !flag('force')) {
    throw new Error(`${base}.json ya existe y puede tener correcciones; --force lo reemplaza`);
  }
  writeGenerated(base, await generateClass(course, n));
  console.log(`${base}.md`);
}

const isMain = () => {
  try { return realpathSync(process.argv[1]) === realpathSync(fileURLToPath(import.meta.url)); } catch { return false; }
};
if (isMain()) {
  main().catch((e) => { console.error(`ERROR: ${e.message}`); process.exitCode = 1; });
}
