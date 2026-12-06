// Tests contra un PostgreSQL real descartable (no mockeado). Se saltan sin UX_TEST_PG_URL.
// UX_TEST_PG_URL apunta a un servidor de pruebas con permiso de CREATE DATABASE (nunca la BD de trabajo):
//   docker run --rm -d --name ux_pg_test -e POSTGRES_PASSWORD=test -p 55432:5432 postgres:16-alpine
//   UX_TEST_PG_URL=postgresql://postgres:test@localhost:55432/postgres npx vitest run src/__tests__/credential.pg.test.ts
// Cada bloque crea su propia BD (esquema base + migración) y la borra al terminar.
import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { randomUUID } from 'node:crypto';
import { Client } from 'pg';
import request from 'supertest';
import jwt from 'jsonwebtoken';

const ADMIN_URL = process.env.UX_TEST_PG_URL;
const ROOT      = resolve(__dirname, '../../../..');
const SECRET    = 'test-jwt-secret-that-is-long-enough-here-ok';
const readSql   = (p: string) => readFileSync(resolve(ROOT, p), 'utf8');

function dbUrl(name: string) {
  const u = new URL(ADMIN_URL!);
  u.pathname = `/${name}`;
  return u.toString();
}

async function admin<T>(fn: (c: Client) => Promise<T>): Promise<T> {
  const c = new Client({ connectionString: ADMIN_URL });
  await c.connect();
  try { return await fn(c); } finally { await c.end(); }
}

async function createDb(name: string, sql: string[]) {
  await admin(c => c.query(`CREATE DATABASE ${name}`));
  const c = new Client({ connectionString: dbUrl(name) });
  await c.connect();
  try { for (const s of sql) await c.query(s); } finally { await c.end(); }
}

const dropDb = (name: string) => admin(c => c.query(`DROP DATABASE IF EXISTS ${name} WITH (FORCE)`));

async function seedUserCourse(c: Client) {
  const user = randomUUID(), course = randomUUID();
  await c.query(`INSERT INTO users (id, email, full_name) VALUES ($1, $2, 'Ana')`, [user, `${user}@test.local`]);
  await c.query(`INSERT INTO courses (id, title, slug) VALUES ($1, 'SQL', $2)`, [course, `sql-${course}`]);
  return { user, course };
}

describe.skipIf(!ADMIN_URL)('credentials contra PostgreSQL real', { timeout: 60_000 }, () => {
  const SCHEMA  = ADMIN_URL ? readSql('docs/02-database-schema.sql') : '';
  const MIG_011 = ADMIN_URL ? readSql('infra/migrations/011-badges-unique-course.sql') : '';

  describe('migración 011 sobre duplicados', () => {
    const DB = `ux_test_011_${Date.now()}`;
    afterAll(() => dropDb(DB), 60_000);

    it('limpia duplicados conservando lo más antiguo y se puede aplicar dos veces', async () => {
      await createDb(DB, [SCHEMA]);
      const c = new Client({ connectionString: dbUrl(DB) });
      await c.connect();
      try {
        const { user, course } = await seedUserCourse(c);
        const other = randomUUID();
        await c.query(`INSERT INTO users (id, email, full_name) VALUES ($1, $2, 'Beto')`, [other, `${other}@test.local`]);
        // Tres badges del mismo curso: b1 (canónico, el más antiguo), b2 y b3; más uno sin curso.
        const b1 = randomUUID(), b2 = randomUUID(), b3 = randomUUID(), loose = randomUUID();
        await c.query(
          `INSERT INTO badges (id, name, course_id, created_at) VALUES
             ($1, 'SQL', $4, NOW() - interval '3 days'), ($2, 'SQL', $4, NOW() - interval '2 days'),
             ($3, 'SQL', $4, NOW() - interval '1 day'),  ($5, 'Suelta', NULL, NOW())`,
          [b1, b2, b3, course, loose]);
        // Ana: credencial vieja en b2 y nueva en b1 → se conserva la de b2 (más antigua), re-apuntada a b1.
        // Beto: una sola, en b3 → re-apuntada a b1; b2 y b3 quedan sin referencias y se borran.
        const keep = randomUUID(), drop = randomUUID(), beto = randomUUID();
        await c.query(
          `INSERT INTO user_badges (id, user_id, badge_id, issued_at) VALUES
             ($1, $4, $6, NOW() - interval '2 days'), ($2, $4, $7, NOW() - interval '1 day'),
             ($3, $5, $8, NOW())`,
          [keep, drop, beto, user, other, b2, b1, b3]);

        await c.query(MIG_011);
        await c.query(MIG_011); // idempotente

        const { rows: badges } = await c.query(`SELECT id FROM badges WHERE course_id = $1`, [course]);
        expect(badges.map(r => r.id)).toEqual([b1]);
        const { rows: [{ n: looseLeft }] } = await c.query(
          `SELECT count(*)::int AS n FROM badges WHERE id = $1`, [loose]);
        expect(looseLeft).toBe(1);
        const { rows: ub } = await c.query(`SELECT id, user_id, badge_id FROM user_badges ORDER BY issued_at`);
        expect(ub).toEqual([
          { id: keep, user_id: user,  badge_id: b1 },
          { id: beto, user_id: other, badge_id: b1 },
        ]);
        const { rows: idx } = await c.query(
          `SELECT indexdef FROM pg_indexes WHERE indexname = 'uq_badges_course_id'`);
        expect(idx[0].indexdef).toMatch(/UNIQUE INDEX .*\(course_id\) WHERE \(course_id IS NOT NULL\)/);
      } finally { await c.end(); }
    });
  });

  describe('emisión concurrente', () => {
    const DB = `ux_test_claim_${Date.now()}`;
    let app: import('express').Express;
    let pool: import('pg').Pool | undefined;
    let ids: { user: string; course: string };

    beforeAll(async () => {
      await createDb(DB, [SCHEMA, MIG_011]);
      const c = new Client({ connectionString: dbUrl(DB) });
      await c.connect();
      try {
        ids = await seedUserCourse(c);
        await c.query(`INSERT INTO enrollments (user_id, course_id, progress_pct) VALUES ($1, $2, 100)`,
          [ids.user, ids.course]);
      } finally { await c.end(); }
      // El pool del servicio se crea al importar: se apunta a la BD de prueba antes.
      process.env.DATABASE_URL = dbUrl(DB);
      ({ app }  = await import('../app'));
      ({ pool } = await import('../db/postgres'));
    }, 60_000);

    afterAll(async () => {
      await pool?.end();
      await dropDb(DB);
    }, 60_000);

    it('reclamos simultáneos emiten una sola credencial', async () => {
      const token = jwt.sign({ sub: ids.user, role: 'student' }, SECRET, { expiresIn: '1h' });
      const claim = () => request(app).post('/credentials')
        .set('Authorization', `Bearer ${token}`).send({ courseId: ids.course });

      const results = await Promise.all([claim(), claim(), claim(), claim()]);
      expect(results.map(r => r.status).sort()).toEqual([201, 409, 409, 409]);
      for (const r of results.filter(r => r.status === 409)) expect(r.body.message).toBe('Credencial ya emitida');

      const { rows: [{ badges }] } = await pool!.query(
        `SELECT count(*)::int AS badges FROM badges WHERE course_id = $1`, [ids.course]);
      const { rows: [{ creds }] } = await pool!.query(
        `SELECT count(*)::int AS creds FROM user_badges WHERE user_id = $1`, [ids.user]);
      expect(badges).toBe(1);
      expect(creds).toBe(1);
    });
  });
});
