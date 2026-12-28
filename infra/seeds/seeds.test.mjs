// node --test infra/seeds/seeds.test.mjs
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';
import { LATEX, ShapeError, checkResponse, renderClass, validateClass } from '../../scripts/generar-clase-cursoapp.mjs';
import { validatePlan } from './plan-piloto.mjs';

const load = () => JSON.parse(readFileSync(new URL('./plan-piloto.json', import.meta.url), 'utf8'));
const loadClass = () => JSON.parse(readFileSync(new URL('./clases/matematica-basica/clase-01.json', import.meta.url), 'utf8'));
const quiz = (question) => ({ quiz: [1, 2, 3].map((id) => ({ id, question, options: ['a', 'b', 'c', 'd'], correctOptionIndex: 0, explanation: 'e' })) });
const concept = { concept: 'c', explanation: 'e', example: 'x' };

test('el plan del repo es válido', () => assert.deepEqual(validatePlan(load()), []));

test('el validador detecta cada tipo de error', () => {
  const broken = [
    (p) => p.courses[0].classes.pop(),
    (p) => { p.courses[0].classes[1] = p.courses[0].classes[0]; },
    (p) => { p.courses[1].slug = p.courses[0].slug; },
    (p) => { p.programs[0].courses[1].position = p.programs[0].courses[0].position; },
    (p) => { p.programs[0].courses[0].credits = 11; },
    (p) => { p.programs[0].courses[0].area = 'otra'; },
    (p) => { p.programs[0].courses[0].slug = 'no-existe'; },
    (p) => { p.programs[0].courses = p.programs[0].courses.filter((e) => e.term !== 10); },
    // Una carrera de 8 ciclos sin los ciclos 9 y 10 no debe pasar.
    (p) => { p.programs[0].terms = 8; p.programs[0].courses = p.programs[0].courses.filter((e) => e.term <= 8); },
    (p) => { p.programs[0].slug = 'Mal Slug'; },
    (p) => { delete p.programs[0].name; },
    (p) => { delete p.programs[0].certificate_title; },
    (p) => { for (const c of p.courses) delete c.generate; },
  ];
  broken.forEach((change, i) => {
    const plan = load();
    change(plan);
    assert.notEqual(validatePlan(plan).length, 0, `caso ${i}`);
  });
});

test('acepta contenido real, aunque su resumen empiece como el de respaldo', () => {
  assert.ok(checkResponse('generate-pillar-quiz', quiz('¿Qué número es racional?')));
  const real = { summary: 'Este objetivo aborda los fundamentos de los conjuntos numéricos.', practicalExample: 'p', keyConcepts: Array(3).fill(concept) };
  assert.ok(checkResponse('explain-objective', real));
});

test('recorta lo que sobra en lugar de rechazarlo', () => {
  const extra = { conclusions: Array.from({ length: 21 }, (_, i) => ({ text: `idea ${i}` })) };
  assert.equal(checkResponse('generate-pillar-conclusions', extra).conclusions.length, 20);
});

test('rechaza el respaldo, Ollama, LaTeX y formas inválidas', () => {
  // Textos copiados de los getFallback* de cursoapp/server.ts.
  const fallback = [
    ['generate-pillar-quiz', quiz('¿Cuál es uno de los objetivos principales de "Números"?')],
    ['generate-objective-quiz', quiz('¿Cuál es el primer paso al aplicar "Números" en un caso real?')],
    ['generate-pillar-deepdive', { deepDive: { introMarkdown: 'i', sections: Array(3).fill({ heading: 'h', content: 'Profundización sobre "h" dentro de Números.' }) } }],
    ['explain-objective', { practicalExample: 'p', keyConcepts: Array(3).fill({ ...concept, explanation: 'Antes de aplicar "x" hace falta entender sus principios base: qué problema resuelve.' }) }],
    ['generate-pillar-conclusions', { conclusions: Array.from({ length: 20 }, (_, i) => ({ text: `Conclusión ${i + 1}: repasa y aplica lo aprendido sobre "x" en tu contexto real.` })) }],
    ['generate-pillar-quiz', { ...quiz('real'), _source: 'ollama' }],
  ];
  for (const [endpoint, body] of fallback) {
    assert.throws(() => checkResponse(endpoint, body), (e) => !(e instanceof ShapeError), endpoint);
  }
  const shape = [
    ['generate-pillar-quiz', { quiz: quiz('real').quiz.map((q) => ({ ...q, correctOptionIndex: 4 })) }],
    ['generate-pillar-conclusions', { conclusions: Array.from({ length: 19 }, () => ({ text: 'idea' })) }],
    ['generate-pillar-conclusions', { conclusions: Array.from({ length: 20 }, () => ({ text: 'Usa $\\frac{a}{b}$ con b ≠ 0' })) }],
  ];
  for (const [endpoint, body] of shape) assert.throws(() => checkResponse(endpoint, body), ShapeError, endpoint);
});

test('la clase revisada es válida y una clase mal corregida no', () => {
  assert.deepEqual(validateClass(loadClass()), []);
  const bad = loadClass();
  bad.sections[0].practice[0].correctOptionIndex = 4;
  delete bad.quiz[1].explanation;
  assert.equal(validateClass(bad).length, 2);
});

// Figuras de clase (cambio clase-1-amena): citadas como ![alt](figuras/clase-NN-tema.svg).
const classDir = new URL('./clases/matematica-basica/', import.meta.url);
const readFigure = (path) => (existsSync(new URL(path, classDir)) ? readFileSync(new URL(path, classDir), 'utf8') : null);
// Lista de lo permitido (no de lo prohibido): solo formas, texto y estilo; nada de enlaces, scripts ni animación.
const ELEMENTS = new Set(['svg', 'title', 'g', 'rect', 'ellipse', 'circle', 'line', 'polygon', 'path', 'text']);
const ATTRIBUTES = new Set(['xmlns', 'viewBox', 'role', 'font-family', 'font-size', 'font-weight', 'fill', 'stroke', 'stroke-width',
  'x', 'y', 'x1', 'y1', 'x2', 'y2', 'width', 'height', 'rx', 'ry', 'cx', 'cy', 'r', 'points', 'd', 'text-anchor']);
const SVG_NS = 'http://www.w3.org/2000/svg';

/** Problemas de un SVG: XML bien formado con una sola raíz <svg xmlns> que cierra el archivo, solo
 * elementos y atributos permitidos, valores entre comillas y texto sin `<` ni `&` sueltos. */
function svgProblems(svg) {
  const src = svg.trim();
  const problems = [];
  const stack = [];
  let closedRoot = false;
  let last = 0;
  for (const m of src.matchAll(/<[^<>]*>/g)) {
    const text = src.slice(last, m.index);
    last = m.index + m[0].length;
    if (/[<>]|&(?!(amp|lt|gt|quot|apos|#\d+);)/.test(text)) problems.push('texto con < o & sin escapar');
    if (closedRoot) { problems.push('contenido después de </svg>'); break; }
    const tag = /^<(\/?)([a-zA-Z]+)((?:\s+[a-zA-Z][a-zA-Z0-9-]*="[^"<&]*")*)\s*(\/?)>$/.exec(m[0]);
    if (!tag) { problems.push(`etiqueta no permitida: ${m[0].slice(0, 40)}`); continue; }
    const [, close, name, attrs, self] = tag;
    if (!ELEMENTS.has(name)) problems.push(`elemento no permitido: ${name}`);
    for (const [, attr] of attrs.matchAll(/([a-zA-Z][a-zA-Z0-9-]*)="/g)) if (!ATTRIBUTES.has(attr)) problems.push(`atributo no permitido: ${attr}`);
    if (/url\(|@import|javascript:|expression\(/i.test(attrs)) problems.push('valor con url(), @import o javascript:');
    if (stack.length === 0 && !close && (name !== 'svg' || last !== m[0].length)) problems.push('la raíz debe ser <svg> al inicio');
    if (name === 'svg' && !close && !attrs.includes(`xmlns="${SVG_NS}"`)) problems.push('falta xmlns de SVG');
    if (name === 'svg' && !close && !/\sviewBox="/.test(attrs)) problems.push('falta viewBox');
    if (close) { if (stack.pop() !== name) problems.push(`cierre inesperado: ${name}`); }
    else if (!self) stack.push(name);
    if (stack.length === 0) closedRoot = true;
  }
  if (src.slice(last).trim() || stack.length || !closedRoot) problems.push('XML mal formado o sin cerrar');
  if (!/<title>[^<]+<\/title>/.test(src)) problems.push('falta title');
  return problems;
}

/** Problemas de las figuras citadas en un texto; read(path) devuelve el SVG o null. */
function figureProblems(text, read) {
  const problems = [];
  const cited = [...text.matchAll(/!\[([^\]]*)\]\(([^)]*)\)/g)];
  for (const [, alt, path] of cited) {
    if (!/^figuras\/clase-\d{2}-[a-z0-9-]+\.svg$/.test(path)) { problems.push(`${path}: ruta`); continue; }
    if (!alt.trim()) problems.push(`${path}: sin texto alternativo`);
    const svg = read(path);
    if (svg === null) { problems.push(`${path}: no existe`); continue; }
    for (const p of svgProblems(svg)) problems.push(`${path}: ${p}`);
  }
  return { cited: cited.map((m) => m[2]), problems };
}

test('la clase 1 cita sus 4 figuras, válidas y sin contenido activo', () => {
  const { cited, problems } = figureProblems(JSON.stringify(loadClass()), readFigure);
  assert.deepEqual(problems, []);
  assert.deepEqual(cited.sort(), ['conjuntos', 'distributiva', 'recta', 'valor-absoluto'].map((t) => `figuras/clase-01-${t}.svg`));
});

test('el chequeo de figuras acepta lo permitido y rechaza alt vacío, ruta, XML roto y contenido activo', () => {
  const head = `<svg xmlns="${SVG_NS}" viewBox="0 0 1 1"><title>t</title>`;
  const ok = `${head}<rect x="0" y="0"/><text x="1">a ≤ b &amp; c</text></svg>`;
  const fig = '![a](figuras/clase-01-x.svg)';
  assert.deepEqual(figureProblems(fig, () => ok).problems, []);
  const cases = [
    ['![](figuras/clase-01-x.svg)', ok],
    [fig, null],
    ['![a](../secreto.svg)', ok],
    [fig, `${head}<script>alert(1)</script></svg>`],
    [fig, `${head}<a href="https://x.y">x</a></svg>`],
    [fig, `${head}<a href=https://x.y>x</a></svg>`],
    [fig, `${head}<rect onclick="x()"/></svg>`],
    [fig, `${head}<rect/onclick="x()"/></svg>`],
    [fig, `${head}<g><set attributeName="href" to="javascript:alert(1)"/></g></svg>`],
    [fig, `${head}<rect fill="url(https://x.y/a.svg#p)"/></svg>`],
    [fig, `${head}<text font-family="@import x">t</text></svg>`],
    [fig, `${head}<g></svg>`],
    [fig, `${head}<text>a < b</text></svg>`],
    [fig, `${head}<text>a & b</text></svg>`],
    [fig, `${head}</svg><rect/>`],
    [fig, '<svg viewBox="0 0 1 1"><title>t</title></svg>'],
    [fig, `<svg xmlns="${SVG_NS}"><title>t</title></svg>`],
  ];
  cases.forEach(([text, svg], i) => assert.notEqual(figureProblems(text, () => svg).problems.length, 0, `caso ${i}`));
});

test('el .md de la clase 1 coincide con el JSON y no trae LaTeX', () => {
  const md = readFileSync(new URL('clase-01.md', classDir), 'utf8').replaceAll('\r\n', '\n');
  assert.equal(md, renderClass(loadClass()));
  assert.ok(!LATEX.test(JSON.stringify(loadClass()).replaceAll('\\\\', '\\')));
});
