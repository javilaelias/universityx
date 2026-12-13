import { describe, it, expect, vi, afterAll, beforeAll } from 'vitest';
import jwt from 'jsonwebtoken';
import type { AddressInfo } from 'net';
import type { Server } from 'http';

// Contrato HTTP de /notifications/* (status + forma de la respuesta), grabado contra
// notification-service antes de fusionarlo en lms (UC7); aquí corre contra la app de lms. No regrabar sin cambiar el contrato a propósito.
const h = vi.hoisted(() => {
  Object.assign(process.env, {
    DATABASE_URL: 'postgresql://test:test@localhost:5432/test_db',
    REDIS_URL: 'redis://:test@localhost:6379',
    JWT_SECRET: 'x'.repeat(43),
    INTERNAL_SERVICE_TOKEN: 'c-tok',
    WEB_BASE_URL: 'http://localhost:3000',
  });
  return { add: vi.fn().mockResolvedValue(undefined), query: vi.fn() };
});

vi.mock('../../modules/notification/queues', () => ({ notificationQueue: { add: h.add } }));
vi.mock('../../db/postgres', () => ({ pool: { query: h.query } }));

import { app } from '../../app';

const USER = '00000000-0000-0000-0000-000000000001';
const bearer = `Bearer ${jwt.sign({ sub: USER, role: 'student', email: 'a@x.test' }, process.env.JWT_SECRET!)}`;
const internal = { 'X-Internal-Token': 'c-tok' };
const auth = { Authorization: bearer };
const fcm = 'f'.repeat(40);
const event = { event: 'ticket.reply', userId: USER, email: 'a@x.test' };

type Case = [name: string, method: string, path: string, headers: Record<string, string>, body?: unknown];

const cases: Case[] = [
  ['trigger sin token interno', 'POST', '/notifications/trigger', {}, event],
  ['trigger payload inválido', 'POST', '/notifications/trigger', internal, {}],
  ['trigger resetUrl ajena', 'POST', '/notifications/trigger', internal,
    { ...event, event: 'auth.password_reset', data: { resetUrl: 'https://otro.test/x' } }],
  ['trigger ok', 'POST', '/notifications/trigger', internal, event],
  ['lista sin JWT', 'GET', '/notifications', {}],
  ['lista con JWT inválido', 'GET', '/notifications', { Authorization: 'Bearer x' }],
  ['lista', 'GET', '/notifications?limit=10', auth],
  ['contador', 'GET', '/notifications/count', auth],
  ['marcar todas', 'PUT', '/notifications/read-all', auth],
  ['marcar una', 'PUT', `/notifications/${USER}/read`, auth],
  ['alta de dispositivo inválida', 'POST', '/notifications/devices', auth, {}],
  ['alta de dispositivo', 'POST', '/notifications/devices', auth, { token: fcm }],
  ['baja de dispositivo inválida', 'DELETE', '/notifications/devices', auth, {}],
  ['baja de dispositivo', 'DELETE', '/notifications/devices', auth, { token: fcm }],
  ['ruta desconocida', 'GET', '/notifications/nada/que/ver', auth],
];

// Forma: conserva las claves y el tipo de cada valor; `message` es parte del contrato y queda literal.
function shape(v: unknown, key = ''): unknown {
  if (key === 'message') return v;
  if (Array.isArray(v)) return v.map((x) => shape(x));
  if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, shape(x, k)]));
  return v === null ? 'null' : typeof v;
}

let server: Server;
let base: string;

beforeAll(() => {
  h.query.mockImplementation(async (sql: string) => {
    if (sql.includes('COUNT(*)')) return { rows: [{ count: '1' }] };
    if (sql.includes('FROM   notifications')) {
      return { rows: [{ id: USER, type: 'ticket_reply', title: 't', body: 'b', data: {}, is_read: false, created_at: '2026-01-01' }] };
    }
    return { rows: [], rowCount: 2 };
  });
  server = app.listen(0);
  base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
});
afterAll(() => { server.close(); });

describe('contrato /notifications', () => {
  it('JSON mal formado y fallo de la BD responden {message}', async () => {
    const bad = await fetch(base + '/notifications/trigger', {
      method: 'POST', headers: { ...internal, 'Content-Type': 'application/json' }, body: '{',
    });
    expect([bad.status, await bad.json()]).toEqual([400, { message: 'Payload inválido' }]);

    vi.spyOn(console, 'error').mockImplementationOnce(() => {});
    h.query.mockRejectedValueOnce(new Error('bd caída'));
    const down = await fetch(base + '/notifications/count', { headers: auth });
    expect([down.status, await down.json()]).toEqual([500, { message: 'Error interno del servidor' }]);
  });

  it('status y forma de cada respuesta', async () => {
    const got: Record<string, unknown> = {};
    for (const [name, method, path, headers, body] of cases) {
      const res = await fetch(base + path, {
        method,
        headers: { ...headers, ...(body ? { 'Content-Type': 'application/json' } : {}) },
        body: body ? JSON.stringify(body) : undefined,
      });
      const text = await res.text();
      got[name] = { status: res.status, body: text ? shape(JSON.parse(text)) : null };
    }
    await expect(JSON.stringify(got, null, 2) + '\n').toMatchFileSnapshot('./contract/notifications.contract.json');
  });
});
