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

vi.mock('../repositories/enrollment.repository', () => ({
  findEnrollment: vi.fn(),
}));

vi.mock('../repositories/course.repository', () => ({
  getCourseWithModules: vi.fn(),
}));

import { app } from '../app';
import * as enrollRepo from '../repositories/enrollment.repository';
import * as courseRepo from '../repositories/course.repository';

const JWT_SECRET = process.env.JWT_SECRET!; // lo fija vitest.config
const COURSE_ID = '00000000-0000-0000-0000-000000000001';
const course = { id: COURSE_ID, title: 'Curso', modules: [] };

const mockEnroll = vi.mocked(enrollRepo);
const mockCourse = vi.mocked(courseRepo);

describe('GET /api/courses/:id (JWT opcional)', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockCourse.getCourseWithModules.mockResolvedValue(course as any);
  });

  it('sin token responde 200 con enrolled=false', async () => {
    const res = await request(app).get(`/api/courses/${COURSE_ID}`);
    expect(res.status).toBe(200);
    expect(res.body.enrolled).toBe(false);
    expect(mockEnroll.findEnrollment).not.toHaveBeenCalled();
  });

  it('con token válido y matrícula responde enrolled=true', async () => {
    mockEnroll.findEnrollment.mockResolvedValueOnce({ id: 'e1' } as any);
    const token = jwt.sign({ sub: 'u1', role: 'student', email: 'a@b.c' }, JWT_SECRET, { expiresIn: '1h' });
    const res = await request(app).get(`/api/courses/${COURSE_ID}`).set('Authorization', `Bearer ${token}`);
    expect(res.status).toBe(200);
    expect(res.body.enrolled).toBe(true);
    expect(mockEnroll.findEnrollment).toHaveBeenCalledWith('u1', COURSE_ID);
  });

  it('con token inválido no corta: 200 como anónimo', async () => {
    const res = await request(app).get(`/api/courses/${COURSE_ID}`).set('Authorization', 'Bearer basura');
    expect(res.status).toBe(200);
    expect(res.body.enrolled).toBe(false);
  });

  it('rechaza un token firmado con otro algoritmo (none)', async () => {
    const token = jwt.sign({ sub: 'u1', role: 'student' }, '', { algorithm: 'none' } as any);
    const res = await request(app).get(`/api/courses/${COURSE_ID}`).set('Authorization', `Bearer ${token}`);
    expect(res.status).toBe(200);
    expect(res.body.enrolled).toBe(false);
  });
});
