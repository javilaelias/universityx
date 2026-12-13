import type { QueryConfig } from 'pg';
import { pool } from '../db/postgres';

// Revocación inmediata del access JWT: el claim `tv` tiene que coincidir con users.token_version
// y el usuario seguir activo. Copia idéntica en auth, lms, credentials y media.
export type TokenState = 'ok' | 'revoked' | 'unavailable';

export const CACHE_TTL_MS = 10_000;
const MAX_ENTRIES = 10_000;
const cache = new Map<string, { version: number; active: boolean; expires: number }>();

export function clearTokenCache(): void {
  cache.clear();
}

export async function checkToken(userId: string, tv = 0): Promise<TokenState> {
  let entry = cache.get(userId);
  // Un `tv` mayor que el cacheado es un login posterior al cambio: se relee.
  if (!entry || entry.expires <= Date.now() || tv > entry.version) {
    try {
      const { rows } = await pool.query<{ token_version: number; is_active: boolean }>({
        text:   'SELECT token_version, is_active FROM users WHERE id = $1',
        values: [userId],
        query_timeout: 3_000,
      } as QueryConfig);
      entry = {
        version: rows[0]?.token_version ?? 0,
        active:  rows[0]?.is_active === true,
        expires: Date.now() + CACHE_TTL_MS,
      };
    } catch (err) {
      console.error('[token-version] no se pudo verificar:', (err as Error).message);
      return 'unavailable';
    }
    if (cache.size >= MAX_ENTRIES) cache.clear();
    cache.set(userId, entry);
  }
  return entry.active && entry.version === tv ? 'ok' : 'revoked';
}
