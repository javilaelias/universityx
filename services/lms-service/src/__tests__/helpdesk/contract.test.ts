import { describe, it, expect, vi, afterAll, beforeAll } from 'vitest';
import jwt from 'jsonwebtoken';
import type { AddressInfo } from 'net';
import type { Server } from 'http';

// Contrato HTTP de /api/tickets* (status + forma de la respuesta), grabado contra helpdesk-service
// antes de fusionarlo en lms (UC8); aquí corre contra la app de lms. No regrabar sin cambiar el contrato a propósito.
const h = vi.hoisted(() => {
  return { query: vi.fn(), add: vi.fn().mockResolvedValue(undefined) };
});

vi.mock('../../db/postgres', () => ({ pool: { query: h.query } }));
vi.mock('../../modules/notification/queues', () => ({ notificationQueue: { add: h.add } }));

import { app } from '../../app';

const USER = '00000000-0000-0000-0000-000000000001';
const ID = '00000000-0000-0000-0000-000000000010';
const GONE = '00000000-0000-0000-0000-000000000099';
const token = (role: string) => ({
  Authorization: `Bearer ${jwt.sign({ sub: USER, role, email: 'a@x.test' }, process.env.JWT_SECRET!)}`,
});
const student = token('student');
const staff = token('support');
const ticket = { category: 'technical', subject: 'No carga el video', description: 'El video del módulo 1 no carga' };

type Case = [name: string, method: string, path: string, headers: Record<string, string>, body?: unknown];

const cases: Case[] = [
  ['lista sin JWT', 'GET', '/api/tickets', {}],
  ['lista con JWT inválido', 'GET', '/api/tickets', { Authorization: 'Bearer x' }],
  ['lista', 'GET', '/api/tickets?page=1&limit=10', student],
  ['alta inválida', 'POST', '/api/tickets', student, { category: 'otra' }],
  ['alta', 'POST', '/api/tickets', student, ticket],
  ['cola de alumno', 'GET', '/api/tickets/queue', student],
  ['cola con estado inválido', 'GET', '/api/tickets/queue?status=otro', staff],
  ['cola', 'GET', '/api/tickets/queue?status=open', staff],
  ['id no UUID', 'GET', '/api/tickets/abc', student],
  ['detalle inexistente', 'GET', `/api/tickets/${GONE}`, student],
  ['detalle', 'GET', `/api/tickets/${ID}`, student],
  ['mensaje inválido', 'POST', `/api/tickets/${ID}/messages`, student, {}],
  ['mensaje de soporte', 'POST', `/api/tickets/${ID}/messages`, staff, { body: 'hola' }],
  ['mensaje a ticket inexistente', 'POST', `/api/tickets/${GONE}/messages`, student, { body: 'hola' }],
  ['estado por alumno', 'PUT', `/api/tickets/${ID}/status`, student, { status: 'resolved' }],
  ['estado inválido', 'PUT', `/api/tickets/${ID}/status`, staff, { status: 'x' }],
  ['estado inexistente', 'PUT', `/api/tickets/${GONE}/status`, staff, { status: 'resolved' }],
  ['estado', 'PUT', `/api/tickets/${ID}/status`, staff, { status: 'resolved' }],
  ['ruta desconocida sin JWT', 'GET', '/api/tickets/a/b/c', {}],
  ['ruta desconocida', 'GET', '/api/tickets/a/b/c', student],
  ['cuerpo demasiado grande', 'POST', '/api/tickets', student, { ...ticket, description: 'x'.repeat(150_000) }],
];

// Forma: conserva las claves y el tipo de cada valor; `message` de error es parte del contrato y queda literal.
function shape(v: unknown, key = ''): unknown {
  if (key === 'message' && typeof v === 'string') return v;
  if (Array.isArray(v)) return v.map((x) => shape(x));
  if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, shape(x, k)]));
  return v === null ? 'null' : typeof v;
}

const row = {
  id: ID, user_id: USER, category: 'technical', subject: 's', description: 'd', status: 'open',
  priority: 'medium', assigned_to: null, resolved_at: null, created_at: '2026-01-01',
  updated_at: '2026-01-01', user_name: 'A', user_email: 'a@x.test',
};
const msg = {
  id: ID, ticket_id: ID, author_id: USER, author_name: 'A', author_role: 'student', body: 'b',
  is_internal: false, created_at: '2026-01-01',
};

let server: Server;
let base: string;

beforeAll(() => {
  vi.spyOn(console, 'log').mockImplementation(() => {});
  vi.spyOn(console, 'error').mockImplementation(() => {});
  h.query.mockImplementation(async (sql: string, params: unknown[] = []) => {
    if (sql.includes('COUNT(*)')) return { rows: [{ count: '1' }] };
    if (params.includes(GONE)) return { rows: [] };
    return { rows: [sql.includes('ticket_messages') ? msg : row] };
  });
  server = app.listen(0);
  base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
});
afterAll(() => { server.close(); });

const call = async (method: string, path: string, headers: Record<string, string>, body?: string) => {
  const res = await fetch(base + path, {
    method, headers: { ...headers, ...(body ? { 'Content-Type': 'application/json' } : {}) }, body,
  });
  const text = await res.text();
  return { status: res.status, body: text ? JSON.parse(text) : null };
};

describe('contrato /api/tickets', () => {
  it('JSON mal formado y fallo de la BD responden {message}', async () => {
    expect(await call('POST', '/api/tickets', student, '{')).toEqual({ status: 400, body: { message: 'Solicitud inválida' } });
    h.query.mockRejectedValueOnce(new Error('bd caída'));
    expect(await call('GET', '/api/tickets', student)).toEqual({ status: 500, body: { message: 'Error interno' } });
  });

  it('status y forma de cada respuesta', async () => {
    const got: Record<string, unknown> = {};
    for (const [name, method, path, headers, body] of cases) {
      const res = await call(method, path, headers, body ? JSON.stringify(body) : undefined);
      got[name] = { status: res.status, body: res.body === null ? null : shape(res.body) };
    }
    await expect(JSON.stringify(got, null, 2) + '\n').toMatchFileSnapshot('./contract/tickets.contract.json');
  });
});
