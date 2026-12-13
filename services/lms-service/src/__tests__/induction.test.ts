import { describe, it, expect, vi, beforeEach } from 'vitest';
import request from 'supertest';
import jwt from 'jsonwebtoken';

vi.mock('../db/postgres', () => ({
  pool:            { query: vi.fn() },
  query:           vi.fn(),
  connectPostgres: vi.fn().mockResolvedValue(undefined),
  withTransaction: vi.fn(),
}));

vi.mock('../db/redis', () => ({
  connectRedis:    vi.fn().mockResolvedValue(undefined),
  cacheGet:        vi.fn().mockResolvedValue(null),
  cacheSet:        vi.fn().mockResolvedValue(undefined),
  cacheInvalidate: vi.fn().mockResolvedValue(undefined),
}));

vi.mock('../modules/notification/notify', () => ({ notifyEnrollment: vi.fn() }));

import { app } from '../app';
import { notifyEnrollment } from '../modules/notification/notify';
import { query } from '../db/postgres';
import { cacheInvalidate } from '../db/redis';
import { ensureInductionEnrollments } from '../repositories/enrollment.repository';

const JWT_SECRET = 'test-jwt-secret-that-is-long-enough-here-ok';
const USER_ID    = '00000000-0000-0000-0000-000000000002';
const COURSE_ID  = '00000000-0000-0000-0000-000000000001';
const auth = (role: string) =>
  `Bearer ${jwt.sign({ sub: USER_ID, role, email: 'x@example.com' }, JWT_SECRET, { expiresIn: '1h' })}`;
const q = vi.mocked(query);

beforeEach(() => vi.resetAllMocks());

describe('ensureInductionEnrollments', () => {
  it('solo matricula usuarios creados desde induction_since, idempotente y en cursos publicados', async () => {
    q.mockResolvedValueOnce({ rows: [{ course_id: COURSE_ID }] } as any);
    expect(await ensureInductionEnrollments(USER_ID)).toEqual([COURSE_ID]);
    const sql = q.mock.calls[0][0] as string;
    expect(sql).toContain('u.created_at >= c.induction_since');
    expect(sql).toContain('c.is_published = true');
    expect(sql).toContain('ON CONFLICT (user_id, course_id) DO NOTHING');
    expect(q.mock.calls[0][1]).toEqual([USER_ID]);
  });
});

describe('GET /api/enrollments', () => {
  it('matricula en inducción antes de listar e invalida el dashboard', async () => {
    q.mockResolvedValueOnce({ rows: [{ course_id: COURSE_ID }] } as any) // ensure
     .mockResolvedValueOnce({ rows: [{ course_id: COURSE_ID }] } as any); // list
    const res = await request(app).get('/api/enrollments').set('Authorization', auth('student'));
    expect(res.status).toBe(200);
    expect(res.body.enrollments).toHaveLength(1);
    expect((q.mock.calls[0][0] as string)).toContain('INSERT INTO enrollments');
    expect(cacheInvalidate).toHaveBeenCalledWith(`dashboard:${USER_ID}`);
    expect(notifyEnrollment).toHaveBeenCalledWith(USER_ID, COURSE_ID);
  });

  it('si la auto-matrícula falla, igual lista', async () => {
    q.mockRejectedValueOnce(new Error('boom')).mockResolvedValueOnce({ rows: [] } as any);
    const res = await request(app).get('/api/enrollments').set('Authorization', auth('student'));
    expect(res.status).toBe(200);
  });
});

describe('GET /api/dashboard', () => {
  it('matricula la inducción antes de consultar el dashboard', async () => {
    q.mockResolvedValueOnce({ rows: [{ course_id: COURSE_ID }] } as any)
     .mockResolvedValue({ rows: [{ full_name: 'Nuevo', avatar_url: null, streak_days: 0, total_badges: 0 }] } as any);
    const res = await request(app).get('/api/dashboard').set('Authorization', auth('student'));
    expect(res.status).toBe(200);
    expect((q.mock.calls[0][0] as string)).toContain('INSERT INTO enrollments');
    expect(cacheInvalidate).toHaveBeenCalledWith(`dashboard:${USER_ID}`);
  });
});

describe('PATCH /api/admin/courses/:id/induction', () => {
  const url = `/api/admin/courses/${COURSE_ID}/induction`;

  it('403 para instructor y estudiante', async () => {
    for (const role of ['instructor', 'student']) {
      const res = await request(app).patch(url).set('Authorization', auth(role)).send({ induction: true });
      expect(res.status).toBe(403);
    }
    expect(q).not.toHaveBeenCalled();
  });

  it('401 sin token', async () => {
    expect((await request(app).patch(url).send({ induction: true })).status).toBe(401);
  });

  it('400 con body inválido o id no UUID', async () => {
    expect((await request(app).patch(url).set('Authorization', auth('admin')).send({ induction: 'si' })).status).toBe(400);
    const res = await request(app).patch('/api/admin/courses/abc/induction').set('Authorization', auth('admin')).send({ induction: true });
    expect(res.status).toBe(400);
    expect(q).not.toHaveBeenCalled();
  });

  it('404 si el curso no existe', async () => {
    q.mockResolvedValueOnce({ rows: [] } as any);
    const res = await request(app).patch(url).set('Authorization', auth('admin')).send({ induction: true });
    expect(res.status).toBe(404);
  });

  it('200 admin marca la inducción', async () => {
    q.mockResolvedValueOnce({ rows: [{ id: COURSE_ID, induction_since: '2026-10-30T00:00:00Z' }] } as any);
    const res = await request(app).patch(url).set('Authorization', auth('admin')).send({ induction: true });
    expect(res.status).toBe(200);
    expect(res.body.course.induction_since).toBeTruthy();
    expect(q.mock.calls[0][1]).toEqual([COURSE_ID, true]);
    expect(cacheInvalidate).toHaveBeenCalledWith('dashboard:*');
  });
});
