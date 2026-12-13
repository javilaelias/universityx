import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { env } from '../config/env';
import { checkToken } from '../lib/token-version';
import type { JwtPayload } from '../types/media.types';

declare global {
  namespace Express {
    interface Request {
      user?: JwtPayload;
    }
  }
}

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
