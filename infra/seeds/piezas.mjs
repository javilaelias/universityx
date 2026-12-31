// Piezas de un curso que no son clase (cambio mb-sil-silabo). Regenerar los .md:  node infra/seeds/piezas.mjs
//
// Van en clases/<curso>/ como silabo.json, parcial.json, proyecto-13.json … proyecto-15.json y final.json.
// Comunes: course, course_title, kind, week, title, status (in_review|approved), source, review[], intro.
//   silabo (semana 1):   competencies[≥3], sessions[16] {week, kind, title, class?, topics?[]},
//                        evaluation[] {name, weeks[], description}, passing, bibliography[≥3]
//   parcial (8), final (16): questions[≥10] con la forma de las preguntas de clase
//                        {id, question, options[4], correctOptionIndex, explanation}; las dos últimas son la clave.
//   proyecto (13–15):    sections[≥1] {heading, content}, rubric[] {criterion, points} que suma 20
//                        (obligatoria en la semana 15, opcional antes).
import { readFileSync, readdirSync, realpathSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

export const PIECE_FILE = /^(silabo|parcial|proyecto-1[345]|final)\.json$/;
const WEEKS = { silabo: [1], parcial: [8], proyecto: [13, 14, 15], final: [16] };
const SESSIONS = ['silabo', ...Array(6).fill('clase'), 'parcial', ...Array(4).fill('clase'), ...Array(3).fill('proyecto'), 'final'];

const isText = (v) => typeof v === 'string' && v.trim() !== '';
const list = (v, min, ok = isText) => Array.isArray(v) && v.length >= min && v.every(ok);
const isQuestion = (q, i) => q?.id === i + 1 && isText(q.question) && isText(q.explanation)
  && list(q.options, 4) && q.options.length === 4 && new Set(q.options).size === 4
  && Number.isInteger(q.correctOptionIndex) && q.correctOptionIndex >= 0 && q.correctOptionIndex < 4;

/** Devuelve la lista de errores; vacía = pieza válida. `file` es el nombre del .json. */
export function validatePiece(p, file) {
  const errors = [];
  const name = p?.kind === 'proyecto' ? `proyecto-${p.week}` : p?.kind;
  if (`${name}.json` !== file) errors.push(`kind/week no corresponden al archivo ${file}`);
  if (!WEEKS[p?.kind]?.includes(p.week)) return [...errors, 'kind o week inválidos'];
  for (const k of ['course', 'course_title', 'title', 'source', 'intro']) if (!isText(p[k])) errors.push(`falta ${k}`);
  if (!['in_review', 'approved'].includes(p.status)) errors.push('status inválido');
  if (!list(p.review, 0)) errors.push('review inválido');

  if (p.kind === 'silabo') {
    if (!list(p.competencies, 3)) errors.push('menos de 3 competencias');
    const sessions = Array.isArray(p.sessions) ? p.sessions : [];
    if (sessions.length !== 16 || !sessions.every((s, i) => s?.week === i + 1 && s.kind === SESSIONS[i] && isText(s.title))) {
      errors.push('se esperan las 16 semanas en orden');
    }
    if (sessions.filter((s) => s?.kind === 'clase').some((s, i) => s.class !== i + 1 || !list(s.topics, 1))) {
      errors.push('clases sin número o sin temas');
    }
    const isRow = (e) => isText(e?.name) && isText(e.description) && list(e.weeks, 1, (w) => w >= 1 && w <= 16);
    if (!list(p.evaluation, 1, isRow)) errors.push('evaluación inválida');
    if (!isText(p.passing)) errors.push('falta passing');
    if (!list(p.bibliography, 3)) errors.push('menos de 3 referencias');
  } else if (p.kind === 'proyecto') {
    if (!list(p.sections, 1, (s) => isText(s?.heading) && isText(s.content))) errors.push('secciones inválidas');
    if (p.week === 15 || p.rubric !== undefined) {
      const isRow = (r) => isText(r?.criterion) && Number.isInteger(r.points) && r.points > 0;
      if (!list(p.rubric, 1, isRow) || p.rubric.reduce((sum, r) => sum + r.points, 0) !== 20) {
        errors.push('rúbrica inválida (debe sumar 20)');
      }
    }
  } else if (!Array.isArray(p.questions) || p.questions.length < 10 || !p.questions.every(isQuestion)) {
    errors.push('preguntas inválidas (mínimo 10, 4 opciones distintas)');
  }
  return errors;
}

export function renderPiece(p) {
  const bullets = (v) => v.map((t) => `- ${t}`).join('\n');
  const out = [
    `# ${p.title}`,
    `**Curso:** ${p.course_title} · **Semana:** ${p.week} · **Estado:** ${p.status === 'approved' ? 'aprobada' : 'en revisión'}`,
    p.intro,
  ];
  if (p.kind === 'silabo') {
    out.push('## Competencias', bullets(p.competencies), '## Sesiones');
    for (const s of p.sessions) {
      out.push(`### Semana ${s.week}. ${s.class ? `Clase ${s.class}: ` : ''}${s.title}`);
      if (s.topics) out.push(bullets(s.topics));
    }
    out.push('## Evaluación',
      bullets(p.evaluation.map((e) => `**${e.name}** (${e.weeks.length > 1 ? 'semanas' : 'semana'} ${e.weeks.join(', ')}): ${e.description}`)),
      p.passing, '## Bibliografía', bullets(p.bibliography));
  } else {
    for (const s of p.sections ?? []) out.push(`## ${s.heading}`, s.content);
    if (p.rubric) out.push('## Rúbrica (20 puntos)', bullets(p.rubric.map((r) => `${r.criterion}: ${r.points}`)));
    if (p.questions) {
      out.push('## Preguntas', p.questions.map((q) =>
        `${q.id}. ${q.question}\n${q.options.map((o, j) => `   - ${'ABCD'[j]}) ${o}`).join('\n')}`).join('\n\n'),
      '## Clave', p.questions.map((q) => `${q.id}. **${'ABCD'[q.correctOptionIndex]}** — ${q.explanation}`).join('\n'));
    }
  }
  return out.join('\n\n') + '\n';
}

const isMain = () => {
  try { return realpathSync(process.argv[1]) === realpathSync(fileURLToPath(import.meta.url)); } catch { return false; }
};
if (isMain()) {
  const root = new URL('./clases/', import.meta.url);
  for (const course of readdirSync(root)) {
    const dir = new URL(`${course}/`, root);
    for (const file of readdirSync(dir).filter((f) => PIECE_FILE.test(f))) {
      const piece = JSON.parse(readFileSync(new URL(file, dir), 'utf8'));
      const errors = validatePiece(piece, file);
      if (errors.length) {
        console.error(`${course}/${file}:\n- ${errors.join('\n- ')}`);
        process.exitCode = 1;
      } else {
        writeFileSync(new URL(file.replace('.json', '.md'), dir), renderPiece(piece));
        console.log(`${course}/${file.replace('.json', '.md')}`);
      }
    }
  }
}
