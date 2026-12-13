import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { env } from '../../../config/env';
import { checkToken } from '../../../lib/token-version';

export interface AuthRequest extends Request {
  userId?: string;
  userRole?: string;
  userEmail?: string;
}

function reject(res: Response, state: 'revoked' | 'unavailable'): void {
  if (state === 'revoked') res.status(401).json({ message: 'Sesión revocada' });
  else res.status(503).json({ message: 'No se pudo verificar la sesión' });
}

export async function requireAuth(req: AuthRequest, res: Response, next: NextFunction) {
  const header = req.headers.authorization;
  if (!header?.startsWith('Bearer ')) {
    res.status(401).json({ message: 'Token requerido' });
    return;
  }
  let payload: { sub: string; role: string; tv?: number; email: string };
  try {
    payload = jwt.verify(header.slice(7), env.JWT_SECRET, { algorithms: ['HS256'] }) as { sub: string; role: string; tv?: number; email: string };
  } catch {
    res.status(401).json({ message: 'Token inválido' });
    return;
  }
  const state = await checkToken(payload.sub, payload.tv);
  if (state !== 'ok') { reject(res, state); return; }
  req.userId   = payload.sub;
  req.userRole = payload.role;
  req.userEmail = payload.email;
  next();
}

export function requireAdmin(req: AuthRequest, res: Response, next: NextFunction) {
  requireAuth(req, res, () => {
    if (!['admin', 'support'].includes(req.userRole ?? '')) {
      res.status(403).json({ message: 'Acceso denegado' });
      return;
    }
    next();
  });
}
