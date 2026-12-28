// Valida plan-piloto.json y genera docs/10-malla-carreras.md:  node infra/seeds/plan-piloto.mjs
import { readFileSync, realpathSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const AREAS = {
  general: 'Estudios generales', base: 'Base de ingeniería', specialty: 'Especialidad',
  elective: 'Electivo', capstone: 'Integración y titulación',
};

/** Devuelve la lista de errores; vacía = plan válido. Los límites son los CHECK de la migración 014. */
export function validatePlan(plan) {
  const errors = [];
  const bySlug = new Map();
  for (const c of plan.courses) {
    if (bySlug.has(c.slug)) errors.push(`curso repetido: ${c.slug}`);
    bySlug.set(c.slug, c);
    if (!/^[a-z0-9-]{1,120}$/.test(c.slug)) errors.push(`slug inválido: ${c.slug}`);
    if (!c.title?.trim() || c.title.length > 500) errors.push(`${c.slug}: título vacío o de más de 500 caracteres`);
    if (c.classes?.length !== 10 || c.classes.some((t) => !t?.trim())) errors.push(`${c.slug}: necesita 10 clases`);
    else if (new Set(c.classes.map((t) => t.toLowerCase())).size !== 10) errors.push(`${c.slug}: clases repetidas`);
  }
  const used = new Set();
  const programSlugs = new Set();
  const generated = plan.courses.filter((c) => c.generate === true).length;
  if (generated !== 4) errors.push(`se esperan 4 cursos con generate: true (hay ${generated})`);
  for (const p of plan.programs) {
    if (programSlugs.has(p.slug)) errors.push(`carrera repetida: ${p.slug}`);
    programSlugs.add(p.slug);
    if (!/^[a-z0-9-]{1,120}$/.test(p.slug ?? '')) errors.push(`slug de carrera inválido: ${p.slug}`);
    for (const k of ['name', 'certificate_title']) {
      if (!p[k]?.trim() || p[k].length > 300) errors.push(`${p.slug}: ${k} vacío o de más de 300 caracteres`);
    }
    if (!p.description?.trim()) errors.push(`${p.slug}: sin descripción`);
    if (p.terms !== 10) errors.push(`${p.slug}: debe tener 10 ciclos (tiene ${p.terms})`);
    const slots = new Set();
    const inProgram = new Set();
    for (const e of p.courses) {
      const slot = `${e.term}/${e.position}`;
      if (!bySlug.has(e.slug)) errors.push(`${p.slug}: curso inexistente ${e.slug}`);
      if (inProgram.has(e.slug)) errors.push(`${p.slug}: curso repetido ${e.slug}`);
      if (slots.has(slot)) errors.push(`${p.slug}: posición repetida ${slot}`);
      if (!(Number.isInteger(e.position) && e.position >= 1)) errors.push(`${p.slug}/${e.slug}: posición ${e.position}`);
      if (!(Number.isInteger(e.term) && e.term >= 1 && e.term <= p.terms)) errors.push(`${p.slug}/${e.slug}: ciclo ${e.term}`);
      if (!(Number.isInteger(e.credits) && e.credits >= 1 && e.credits <= 10)) errors.push(`${p.slug}/${e.slug}: créditos ${e.credits}`);
      if (!Object.hasOwn(AREAS, e.area)) errors.push(`${p.slug}/${e.slug}: área ${e.area}`);
      inProgram.add(e.slug);
      slots.add(slot);
      used.add(e.slug);
    }
    for (let t = 1; t <= p.terms; t++) if (!p.courses.some((e) => e.term === t)) errors.push(`${p.slug}: ciclo ${t} vacío`);
  }
  for (const slug of bySlug.keys()) if (!used.has(slug)) errors.push(`curso sin carrera: ${slug}`);
  return errors;
}

const credits = (p) => p.courses.reduce((sum, e) => sum + e.credits, 0);

export function renderPlan(plan) {
  const bySlug = new Map(plan.courses.map((c) => [c.slug, c]));
  const shared = (slug) => plan.programs.filter((p) => p.courses.some((e) => e.slug === slug)).length > 1;
  const out = [
    '# Malla de las 3 carreras',
    '> Generado por `node infra/seeds/plan-piloto.mjs` desde `infra/seeds/plan-piloto.json`. No editar a mano.',
    `${plan.programs.length} carreras · ${plan.courses.length} cursos distintos · ${plan.courses.length * 10} clases. ` +
      'Cada curso dura 16 semanas: 1 sílabo · 2–7 clases 1–6 · 8 parcial · 9–12 clases 7–10 · 13–15 proyecto · 16 final.',
  ];
  for (const p of plan.programs) {
    out.push(`## ${p.name}`, p.description,
      `**${p.certificate_title}** · ${p.terms} ciclos · ${p.courses.length} cursos · ${credits(p)} créditos referenciales`);
    for (let t = 1; t <= p.terms; t++) {
      const rows = p.courses.filter((e) => e.term === t).sort((a, b) => a.position - b.position);
      out.push(`### Ciclo ${t}`, ['| Curso | Créditos | Área |', '|---|---|---|', ...rows.map((e) =>
        `| [${bySlug.get(e.slug).title}](#${e.slug})${shared(e.slug) ? ' (común)' : ''} | ${e.credits} | ${AREAS[e.area]} |`)].join('\n'));
    }
  }
  out.push('## Clases por curso');
  for (const c of plan.courses) {
    out.push(`<a id="${c.slug}"></a>`, `### ${c.title}`, c.classes.map((t, i) => `${i + 1}. ${t}`).join('\n'));
  }
  return out.join('\n\n') + '\n';
}

const isMain = () => {
  try { return realpathSync(process.argv[1]) === realpathSync(fileURLToPath(import.meta.url)); } catch { return false; }
};
if (isMain()) {
  const plan = JSON.parse(readFileSync(new URL('./plan-piloto.json', import.meta.url), 'utf8'));
  const errors = validatePlan(plan);
  if (errors.length) {
    console.error(errors.join('\n'));
    process.exitCode = 1;
  } else {
    writeFileSync(new URL('../../docs/10-malla-carreras.md', import.meta.url), renderPlan(plan));
    for (const p of plan.programs) console.log(`${p.slug}: ${p.courses.length} cursos, ${credits(p)} créditos`);
    console.log(`${plan.courses.length} cursos distintos, ${plan.courses.length * 10} clases`);
  }
}
