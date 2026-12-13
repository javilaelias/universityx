import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import jwt from 'jsonwebtoken';

const dbQuery = vi.fn();
vi.mock('../db/postgres', () => ({ pool: { query: (...a: unknown[]) => dbQuery(...a) }, query: vi.fn() }));
vi.unmock('../lib/token-version');

import { requireAuth, optionalAuth } from '../middleware/auth.middleware';
import { requireAuth as requireAuthNotif } from '../modules/notification/middleware/auth';
import { clearTokenCache, CACHE_TTL_MS } from '../lib/token-version';

const SECRET = 'test-jwt-secret-that-is-long-enough-here-ok';
const SUB = '00000000-0000-0000-0000-000000000001';

async function run(tv?: number) {
  const token = jwt.sign({ sub: SUB, role: 'student', email: 'a@x.test', ...(tv === undefined ? {} : { tv }) },
    SECRET, { algorithm: 'HS256', expiresIn: '1h' });
  const res = { status: vi.fn().mockReturnThis(), json: vi.fn().mockReturnThis() };
  const next = vi.fn();
  await requireAuth({ headers: { authorization: `Bearer ${token}` } } as never, res as never, next);
  return { status: next.mock.calls.length ? 200 : res.status.mock.calls[0]?.[0] };
}

const user = (token_version: number, is_active = true) => ({ rows: [{ token_version, is_active }] });

beforeEach(() => { dbQuery.mockReset(); clearTokenCache(); vi.useFakeTimers(); });
afterEach(() => { vi.useRealTimers(); });

describe('requireAuth: revocación del access token', () => {
  it('usuario desactivado: 401 en cuanto vence la caché (≤ 30 s)', async () => {
    dbQuery.mockResolvedValue(user(0));
    expect((await run(0)).status).toBe(200);
    dbQuery.mockResolvedValue(user(1, false));
    expect((await run(0)).status).toBe(200);
    expect(dbQuery).toHaveBeenCalledTimes(1);
    expect(CACHE_TTL_MS).toBeLessThanOrEqual(30_000);
    vi.advanceTimersByTime(CACHE_TTL_MS + 1);
    expect((await run(0)).status).toBe(401);
  });

  it('rol cambiado (versión distinta) o usuario inexistente: 401', async () => {
    dbQuery.mockResolvedValue(user(2));
    expect((await run(1)).status).toBe(401);
    clearTokenCache();
    dbQuery.mockResolvedValue({ rows: [] });
    expect((await run(0)).status).toBe(401);
  });

  it('token sin tv vale mientras la versión sea 0', async () => {
    dbQuery.mockResolvedValue(user(0));
    expect((await run()).status).toBe(200);
  });

  it('un tv mayor que el cacheado se relee sin esperar la caché', async () => {
    dbQuery.mockResolvedValue(user(0));
    await run(0);
    dbQuery.mockResolvedValue(user(1));
    expect((await run(1)).status).toBe(200);
  });

  it('sin BD falla cerrado con 503 y no cachea el fallo', async () => {
    dbQuery.mockRejectedValueOnce(new Error('ECONNREFUSED'));
    expect((await run(0)).status).toBe(503);
    dbQuery.mockResolvedValue(user(0));
    expect((await run(0)).status).toBe(200);
  });
});

describe('otros middlewares de lms', () => {
  const headers = () => ({ authorization: `Bearer ${jwt.sign({ sub: SUB, role: 'admin', tv: 0 }, SECRET, { algorithm: 'HS256' })}` });

  it('notification rechaza al revocado', async () => {
    dbQuery.mockResolvedValue(user(1, false));
    const res = { status: vi.fn().mockReturnThis(), json: vi.fn().mockReturnThis() };
    const next = vi.fn();
    await requireAuthNotif({ headers: headers() } as never, res as never, next);
    expect(res.status).toHaveBeenCalledWith(401);
    expect(next).not.toHaveBeenCalled();
  });

  it('optionalAuth trata al revocado como anónimo', async () => {
    dbQuery.mockResolvedValue(user(1, false));
    const req = { headers: headers() } as { headers: object; user?: unknown };
    const next = vi.fn();
    await optionalAuth(req as never, {} as never, next);
    expect(next).toHaveBeenCalledOnce();
    expect(req.user).toBeUndefined();
  });
});
