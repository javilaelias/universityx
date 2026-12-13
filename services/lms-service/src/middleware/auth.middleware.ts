import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { env } from '../config/env';
import { checkToken } from '../lib/token-version';
import type { JwtPayload } from '../types/lms.types';

function reject(res: Response, state: 'revoked' | 'unavailable'): void {
  if (state === 'revoked') res.status(401).json({ error: 'Sesión revocada' });
  else res.status(503).json({ error: 'No se pudo verificar la sesión' });
}

export async function requireAuth(req: Request, res: Response, next: NextFunction): Promise<void> {
  const header = req.headers.authorization;
  if (!header?.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Token requerido' });
    return;
  }
  let payload: JwtPayload;
  try {
    payload = jwt.verify(header.slice(7), env.JWT_SECRET, { algorithms: ['HS256'] }) as JwtPayload;
  } catch {
    res.status(401).json({ error: 'Token inválido o expirado' });
    return;
  }
  const state = await checkToken(payload.sub, payload.tv);
  if (state !== 'ok') { reject(res, state); return; }
  req.user = payload;
  next();
}

export function requireRole(...roles: string[]) {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (!req.user || !roles.includes(req.user.role)) {
      res.status(403).json({ error: 'Acceso no autorizado' });
      return;
    }
    next();
  };
}

// JWT opcional (p. ej. GET /courses/:id): si viene un Bearer válido pone req.user; si falta o es
// inválido (o revocado, o no verificable) sigue como anónimo. Nunca corta la petición.
export async function optionalAuth(req: Request, _res: Response, next: NextFunction): Promise<void> {
  const header = req.headers.authorization;
  if (header?.startsWith('Bearer ')) {
    try {
      const payload = jwt.verify(header.slice(7), env.JWT_SECRET, { algorithms: ['HS256'] }) as JwtPayload;
      if (await checkToken(payload.sub, payload.tv) === 'ok') req.user = payload;
    } catch { /* token inválido o expirado: anónimo */ }
  }
  next();
}
