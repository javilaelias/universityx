import { describe, it, expect, vi, beforeEach } from 'vitest';
import request from 'supertest';
import jwt from 'jsonwebtoken';

vi.mock('../../db/postgres', () => ({ pool: { query: vi.fn() } }));

import { app } from '../../app';
import { pool } from '../../db/postgres';

const JWT_SECRET = 'test-jwt-secret-that-is-long-enough-here-ok';
const USER_ID    = '00000000-0000-0000-0000-000000000002';
const ITEM_ID    = '00000000-0000-0000-0000-000000000020';
const KEY_1      = '00000000-0000-4000-8000-000000000001';
const KEY_2      = '00000000-0000-4000-8000-000000000002';
const OCCURRED   = '2026-12-06T10:00:00.000Z';

// pool.query está sobrecargado; para el mock alcanza con la firma genérica.
const query = pool.query as unknown as ReturnType<typeof vi.fn>;

function token(sub = USER_ID) {
  return `Bearer ${jwt.sign({ sub, role: 'student' }, JWT_SECRET, { expiresIn: '1h' })}`;
}

beforeEach(() => {
  query.mockReset();
});

describe('auth', () => {
  it('401 sin token en /sync/status', async () => {
    const res = await request(app).get('/sync/status');
    expect(res.status).toBe(401);
  });

  it('401 con token inválido en /sync/batch', async () => {
    const res = await request(app).post('/sync/batch').set('Authorization', 'Bearer no-es-un-jwt').send({});
    expect(res.status).toBe(401);
    expect(query).not.toHaveBeenCalled();
  });
});

describe('GET /sync/status', () => {
  it('devuelve el conteo pendiente del usuario del token', async () => {
    query.mockResolvedValue({ rows: [{ count: '3' }], rowCount: 1 });
    const res = await request(app).get('/sync/status').set('Authorization', token());
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ pendingCount: 3 });
    expect(query.mock.calls[0][1]).toEqual([USER_ID]);
  });
});

describe('POST /sync/batch', () => {
  it('400 con lote vacío', async () => {
    const res = await request(app).post('/sync/batch').set('Authorization', token())
      .send({ deviceId: 'dev-1', events: [] });
    expect(res.status).toBe(400);
  });

  it('400 con tipo de evento desconocido', async () => {
    const res = await request(app).post('/sync/batch').set('Authorization', token()).send({
      deviceId: 'dev-1',
      events: [{ type: 'otro', idempotencyKey: KEY_1, contentItemId: ITEM_ID, occurredAt: OCCURRED }],
    });
    expect(res.status).toBe(400);
  });

  it('aplica un evento nuevo y omite uno repetido (idempotencia)', async () => {
    query
      .mockResolvedValueOnce({ rows: [], rowCount: 1 })   // progress_update: insert aplicado
      .mockResolvedValueOnce({ rows: [], rowCount: 0 })   // content_complete: ya estaba → skipped
      .mockResolvedValue({ rows: [], rowCount: 0 });      // recalc de inscripción
    const res = await request(app).post('/sync/batch').set('Authorization', token()).send({
      deviceId: 'dev-1',
      events: [
        { type: 'progress_update', idempotencyKey: KEY_1, contentItemId: ITEM_ID, progressSeconds: 30, occurredAt: OCCURRED },
        { type: 'content_complete', idempotencyKey: KEY_2, contentItemId: ITEM_ID, occurredAt: OCCURRED },
      ],
    });
    expect(res.status).toBe(200);
    expect(res.body).toMatchObject({ applied: 1, skipped: 1, errors: 0 });
    expect(query.mock.calls[0][1][0]).toBe(USER_ID);
  });

  it('quiz_submit con la misma clave ya procesada se omite', async () => {
    query.mockResolvedValueOnce({ rows: [{ id: 'p1' }], rowCount: 1 });
    const res = await request(app).post('/sync/batch').set('Authorization', token()).send({
      deviceId: 'dev-1',
      events: [{ type: 'quiz_submit', idempotencyKey: KEY_1, contentItemId: ITEM_ID, score: 80, occurredAt: OCCURRED }],
    });
    expect(res.status).toBe(200);
    expect(res.body).toMatchObject({ applied: 0, skipped: 1, errors: 0 });
    expect(query).toHaveBeenCalledTimes(1);
  });

  it('un error de BD en un evento se reporta sin cortar el lote', async () => {
    query
      .mockRejectedValueOnce(new Error('db down'))
      .mockResolvedValueOnce({ rows: [], rowCount: 1 })
      .mockResolvedValue({ rows: [], rowCount: 0 });
    const res = await request(app).post('/sync/batch').set('Authorization', token()).send({
      deviceId: 'dev-1',
      events: [
        { type: 'content_complete', idempotencyKey: KEY_1, contentItemId: ITEM_ID, occurredAt: OCCURRED },
        { type: 'content_complete', idempotencyKey: KEY_2, contentItemId: ITEM_ID, occurredAt: OCCURRED },
      ],
    });
    expect(res.status).toBe(200);
    expect(res.body).toMatchObject({ applied: 1, skipped: 0, errors: 1 });
    expect(res.body.results[0].status).toBe('error');
  });
});

describe('montaje en lms', () => {
  const post = (body: string) => request(app).post('/sync/batch')
    .set('Authorization', token()).set('Content-Type', 'application/json').send(body);

  it('400 {message} con JSON mal formado', async () => {
    const res = await post('{');
    expect(res.status).toBe(400);
    expect(res.body).toEqual({ message: 'Solicitud inválida' });
  });

  it('acepta un cuerpo entre 200 KB (límite global) y 1 MB', async () => {
    const res = await post(JSON.stringify({ deviceId: 'x'.repeat(300_000), events: [] }));
    expect(res.status).toBe(400);
    expect(res.body.message).toBe('Payload inválido');
  });

  it('413 con más de 1 MB', async () => {
    const res = await post(JSON.stringify({ deviceId: 'x'.repeat(1_100_000), events: [] }));
    expect(res.status).toBe(413);
  });

  it('404 {message} en una ruta que no existe', async () => {
    const res = await request(app).get('/sync/otra').set('Authorization', token());
    expect(res.status).toBe(404);
    expect(res.body).toEqual({ message: 'Not found' });
  });

  it('500 en /status con la BD caída', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    query.mockRejectedValue(new Error('db down'));
    const res = await request(app).get('/sync/status').set('Authorization', token());
    expect(res.status).toBe(500);
    expect(res.body).toEqual({ message: 'Error interno' });
  });
});
