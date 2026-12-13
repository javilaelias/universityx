import { describe, it, expect, vi, beforeEach } from 'vitest';
import request from 'supertest';
import jwt from 'jsonwebtoken';

vi.hoisted(() => {
  process.env.INTERNAL_SERVICE_TOKEN   = 'qa-tok';
  process.env.NOTIFICATION_SERVICE_URL = 'http://lms.test:4002';
  process.env.WEB_BASE_URL             = 'http://web.test/';
});

vi.mock('../db/postgres', () => ({
  pool: { query: vi.fn() },
  connectPostgres: vi.fn().mockResolvedValue(undefined),
}));

import { app } from '../app';
import { pool } from '../db/postgres';

const q      = vi.mocked(pool.query);
const USER   = '11111111-1111-1111-1111-111111111111';
const COURSE = '33333333-3333-3333-3333-333333333333';
const token  = jwt.sign({ sub: USER, role: 'student' }, 'test-jwt-secret-that-is-long-enough-here-ok');

function mockIssue(language: string | null) {
  q.mockResolvedValueOnce({ rows: [{ progress_pct: '100', email: 'a@b.com', full_name: 'Ana', language, title: 'SQL' }] } as any)
   .mockResolvedValueOnce({ rows: [] } as any)
   .mockResolvedValueOnce({ rows: [{ id: 'badge-1' }] } as any)
   .mockResolvedValueOnce({ rows: [{ id: 'ub-1', issued_at: '2026-12-13' }] } as any)
   .mockResolvedValueOnce({ rows: [] } as any);
}
const issue = () => request(app).post('/credentials').set('Authorization', `Bearer ${token}`).send({ courseId: COURSE });

beforeEach(() => {
  vi.resetAllMocks();
  vi.unstubAllGlobals();
  vi.spyOn(console, 'error').mockImplementation(() => {});
});

describe('correo de certificado emitido', () => {
  it('llama a /notifications/trigger con token, idioma y enlace de verificación', async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true, status: 202 });
    vi.stubGlobal('fetch', fetchMock);
    mockIssue('en');

    expect((await issue()).status).toBe(201);
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe('http://lms.test:4002/notifications/trigger');
    expect(init.headers['X-Internal-Token']).toBe('qa-tok');
    expect(init.signal).toBeInstanceOf(AbortSignal);
    expect(JSON.parse(init.body)).toEqual({
      event: 'certificate.issued', userId: USER, email: 'a@b.com', locale: 'en',
      data: { userName: 'Ana', courseTitle: 'SQL', certificateUrl: 'http://web.test/verify/ub-1' },
    });
  });

  it.each([
    ['lms caído',        () => vi.fn().mockRejectedValue(new Error('ECONNREFUSED'))],
    ['lms responde 401', () => vi.fn().mockResolvedValue({ ok: false, status: 401 })],
    ['lms no contesta',  () => vi.fn().mockReturnValue(new Promise(() => {}))],
  ])('%s → la emisión responde 201 igual', async (_name, makeFetch) => {
    vi.stubGlobal('fetch', makeFetch());
    mockIssue(null);
    expect((await issue()).status).toBe(201);
  });
});
