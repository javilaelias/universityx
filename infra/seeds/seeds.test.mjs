// node --test infra/seeds/seeds.test.mjs
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { ShapeError, checkResponse, validateClass } from '../../scripts/generar-clase-cursoapp.mjs';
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
