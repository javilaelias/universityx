import { describe, it, expect, vi } from 'vitest';
import jwt from 'jsonwebtoken';

import { requireAuth } from '../middleware/auth.middleware';

const SECRET = 'test-jwt-secret-that-is-long-enough-here-ok';
const claims = { sub: '00000000-0000-0000-0000-000000000001', role: 'admin', email: 'a@x.test' };
const b64 = (o: object) => Buffer.from(JSON.stringify(o)).toString('base64url');

async function run(token: string) {
  const res = { status: vi.fn().mockReturnThis(), json: vi.fn().mockReturnThis() };
  const next = vi.fn();
  await requireAuth({ headers: { authorization: `Bearer ${token}` } } as never, res as never, next);
  return { res, next };
}

describe('requireAuth: solo HS256', () => {
  it('acepta HS256 con el secreto', async () => {
    const { next, res } = await run(jwt.sign(claims, SECRET, { algorithm: 'HS256', expiresIn: '1h' }));
    expect(next).toHaveBeenCalledOnce();
    expect(res.status).not.toHaveBeenCalled();
  });

  it('rechaza alg: none', async () => {
    const { next, res } = await run(`${b64({ alg: 'none', typ: 'JWT' })}.${b64(claims)}.`);
    expect(next).not.toHaveBeenCalled();
    expect(res.status).toHaveBeenCalledWith(401);
  });

  it('rechaza HS512 firmado con el mismo secreto', async () => {
    const { next, res } = await run(jwt.sign(claims, SECRET, { algorithm: 'HS512', expiresIn: '1h' }));
    expect(next).not.toHaveBeenCalled();
    expect(res.status).toHaveBeenCalledWith(401);
  });
});
