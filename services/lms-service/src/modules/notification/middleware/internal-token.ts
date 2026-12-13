import { createHash, timingSafeEqual } from 'crypto';
import { Request, Response, NextFunction } from 'express';
import { env } from '../../../config/env';

export const INTERNAL_TOKEN_HEADER = 'x-internal-token';

const digest = (v: string) => createHash('sha256').update(v, 'utf8').digest();

// Compara el SHA-256 de ambos valores en tiempo constante (mismo largo siempre).
// Sin token configurado falla cerrado: rechaza todo. El token nunca se escribe en logs.
export function isValidInternalToken(given: unknown, expected: string): boolean {
  if (!expected || typeof given !== 'string' || given.length === 0) return false;
  return timingSafeEqual(digest(given), digest(expected));
}

export function requireInternalToken(req: Request, res: Response, next: NextFunction) {
  if (!isValidInternalToken(req.headers[INTERNAL_TOKEN_HEADER], env.INTERNAL_SERVICE_TOKEN)) {
    res.status(401).json({ message: 'Token interno requerido' });
    return;
  }
  next();
}
