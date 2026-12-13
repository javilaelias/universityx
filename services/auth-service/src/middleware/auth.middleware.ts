import { Request, Response, NextFunction } from 'express';
import { verifyAccessToken } from '../services/jwt.service';
import { checkToken } from '../lib/token-version';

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

  let payload;
  try {
    payload = verifyAccessToken(header.slice(7));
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
