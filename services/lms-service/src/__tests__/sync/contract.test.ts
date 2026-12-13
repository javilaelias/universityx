// Contrato de POST /sync/batch: las mismas fixtures las valida Android (SyncContractTest.kt).
import { describe, it, expect, vi } from 'vitest';
import request from 'supertest';
import jwt from 'jsonwebtoken';

vi.mock('../../db/postgres', () => ({ pool: { query: vi.fn() } }));

import { app } from '../../app';
import { pool } from '../../db/postgres';
import batchRequest from './contract/batch-request.json';
import batchResponse from './contract/batch-response.json';

const query = pool.query as unknown as ReturnType<typeof vi.fn>;

describe('contrato POST /sync/batch', () => {
  it('la petición grabada produce la respuesta grabada', async () => {
    query.mockImplementation(async (sql: string, params: unknown[]) => {
      // quiz_submit: la consulta de idempotencia falla → status error
      if (sql.startsWith('SELECT id FROM progress')) throw new Error('db down');
      // content_complete (4 parámetros): ya estaba completo → skipped
      return { rows: [], rowCount: params.length === 4 ? 0 : 1 };
    });
    const auth = jwt.sign({ sub: '00000000-0000-0000-0000-000000000002', role: 'student' }, process.env.JWT_SECRET!);

    const res = await request(app).post('/sync/batch').set('Authorization', `Bearer ${auth}`).send(batchRequest);

    expect(res.status).toBe(200);
    expect(res.body).toEqual(batchResponse);
  });
});
