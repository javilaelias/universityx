import { describe, it, expect, vi, beforeEach } from 'vitest';
import express from 'express';
import type { AddressInfo } from 'net';

const h = vi.hoisted(() => ({ add: vi.fn() }));

vi.mock('../../config/env', () => ({
  env: {
    INTERNAL_SERVICE_TOKEN: 'qa-tok',
    WEB_BASE_URL: 'http://localhost:3000',
  },
}));
vi.mock('../../modules/notification/queues', () => ({ notificationQueue: { add: h.add } }));
vi.mock('../../db/postgres', () => ({ pool: { query: vi.fn() } }));

import routes from '../../modules/notification/routes/notification.routes';
import { isValidInternalToken } from '../../modules/notification/middleware/internal-token';

const payload = { event: 'helpdesk.ticket_created', userId: '00000000-0000-0000-0000-000000000001', email: 'a@x.test' };

async function trigger(token?: string) {
  const app = express();
  app.use(express.json());
  app.use('/notifications', routes);
  const server = app.listen(0);
  try {
    const { port } = server.address() as AddressInfo;
    const headers: Record<string, string> = { 'Content-Type': 'application/json' };
    if (token !== undefined) headers['X-Internal-Token'] = token;
    const res = await fetch(`http://127.0.0.1:${port}/notifications/trigger`, {
      method: 'POST', headers, body: JSON.stringify(payload),
    });
    return res.status;
  } finally {
    server.close();
  }
}

beforeEach(() => { h.add.mockReset(); h.add.mockResolvedValue(undefined); });

describe('POST /notifications/trigger: token interno', () => {
  it('401 sin token y no encola', async () => {
    expect(await trigger()).toBe(401);
    expect(h.add).not.toHaveBeenCalled();
  });

  it('401 con token malo y no encola', async () => {
    expect(await trigger('otro-token')).toBe(401);
    expect(await trigger('')).toBe(401);
    expect(h.add).not.toHaveBeenCalled();
  });

  it('202 con el token correcto', async () => {
    expect(await trigger('qa-tok')).toBe(202);
    expect(h.add).toHaveBeenCalledOnce();
  });
});

describe('isValidInternalToken', () => {
  it('falla cerrado sin token configurado', () => {
    expect(isValidInternalToken('', '')).toBe(false);
    expect(isValidInternalToken('x', '')).toBe(false);
  });
  it('rechaza valores que no son string o de otro largo', () => {
    expect(isValidInternalToken(['qa-tok'], 'qa-tok')).toBe(false);
    expect(isValidInternalToken('qa-tok-x', 'qa-tok')).toBe(false);
    expect(isValidInternalToken('qa-tok', 'qa-tok')).toBe(true);
  });
});
