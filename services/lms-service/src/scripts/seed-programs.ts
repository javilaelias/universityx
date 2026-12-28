// Carga infra/seeds/plan-piloto.json en la BD: carreras, cursos en borrador y mallas (cambio cp4-seed-programs).
// Uso: npm run seed:programs [-- --publish]
// Idempotente por slug y en una transacción: un curso existente no se toca; la malla de cada carrera se reescribe
// desde el plan; is_published de las carreras solo cambia con --publish.
import { readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { withTransaction } from '../db/postgres';
import { cacheInvalidate } from '../db/redis';

const ROOT = resolve(__dirname, '..', '..', '..', '..');
export const DEFAULT_SEEDS_DIR = join(ROOT, 'infra', 'seeds');

export interface PlanEntry { slug: string; term: number; position: number; credits: number; area: string }
export interface PlanProgram {
  slug: string; name: string; description: string; certificate_title: string; terms: number; courses: PlanEntry[];
}
export interface Plan { programs: PlanProgram[]; courses: { slug: string; title: string; classes: string[] }[] }

// Mismo mecanismo que import-cursoapp.ts: require() de ESM (Node ≥ 22.12) con ruta calculada.
const loadEsm = async (path: string) => require(path);

export async function loadPlan(seedsDir = DEFAULT_SEEDS_DIR): Promise<Plan> {
  const plan = JSON.parse(readFileSync(join(seedsDir, 'plan-piloto.json'), 'utf8')) as Plan;
  const { validatePlan } = await loadEsm(join(seedsDir, 'plan-piloto.mjs'));
  const errors: string[] = validatePlan(plan);
  if (errors.length) throw new Error(`plan-piloto.json inválido:\n- ${errors.join('\n- ')}`);
  return plan;
}

export interface SeedResult { coursesCreated: number; programsCreated: number; links: number }

export async function seedPrograms(plan: Plan, publish = false): Promise<SeedResult> {
  return withTransaction(async (client) => {
    const courseIds = new Map<string, string>();
    let coursesCreated = 0;
    for (const c of plan.courses) {
      const ins = await client.query<{ id: string }>(
        `INSERT INTO courses (title, slug, is_published, language) VALUES ($1, $2, false, 'es')
         ON CONFLICT (slug) DO NOTHING RETURNING id`, [c.title, c.slug],
      );
      if (ins.rows[0]) { coursesCreated++; courseIds.set(c.slug, ins.rows[0].id); continue; }
      const { rows: [row] } = await client.query<{ id: string }>('SELECT id FROM courses WHERE slug = $1', [c.slug]);
      courseIds.set(c.slug, row.id);
    }

    let programsCreated = 0;
    let links = 0;
    for (const p of plan.programs) {
      const { rows: [prog] } = await client.query<{ id: string; created: boolean }>(
        `INSERT INTO programs (slug, name, description, certificate_title, terms, is_published)
         VALUES ($1, $2, $3, $4, $5, $6)
         ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description,
           certificate_title = EXCLUDED.certificate_title, terms = EXCLUDED.terms,
           is_published = CASE WHEN $6 THEN true ELSE programs.is_published END, updated_at = NOW()
         RETURNING id, (xmax = 0) AS created`,
        [p.slug, p.name, p.description, p.certificate_title, p.terms, publish],
      );
      if (prog.created) programsCreated++;
      // La malla sigue al plan: se reescribe entera (UNIQUE (program_id, term, position) impide moverla fila a fila).
      await client.query('DELETE FROM program_courses WHERE program_id = $1', [prog.id]);
      for (const e of p.courses) {
        await client.query(
          `INSERT INTO program_courses (program_id, course_id, term, credits, area, position)
           VALUES ($1, $2, $3, $4, $5, $6)`,
          [prog.id, courseIds.get(e.slug), e.term, e.credits, e.area, e.position],
        );
        links++;
      }
    }
    return { coursesCreated, programsCreated, links };
  });
}

export async function invalidate(log: (m: string) => void = console.log) {
  try {
    for (const key of ['programs:*', 'courses:list:*']) await cacheInvalidate(key);
  } catch (e) {
    log(`AVISO: no se pudo invalidar la caché (${(e as Error).message}); expira sola en CACHE_TTL_SEC`);
  }
}

async function main() {
  const argv = process.argv.slice(2);
  const unknown = argv.filter((a) => a !== '--publish');
  if (unknown.length) throw new Error(`argumento desconocido: ${unknown.join(' ')} (uso: seed:programs [-- --publish])`);
  const publish = argv.includes('--publish');
  const plan = await loadPlan();
  const r = await seedPrograms(plan, publish);
  console.log(`${plan.programs.length} carreras (${r.programsCreated} nuevas), ${plan.courses.length} cursos ` +
    `(${r.coursesCreated} nuevos, en borrador), ${r.links} filas de malla${publish ? '; carreras publicadas' : ''}`);
  const { connectRedis, getRedis } = await import('../db/redis');
  try {
    await Promise.race([connectRedis(), new Promise((_r, rej) => setTimeout(() => rej(new Error('sin conexión en 5 s')), 5000))]);
    await invalidate();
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
