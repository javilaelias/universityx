# Diseño

- **Esquema:** `ALTER TABLE users ADD COLUMN IF NOT EXISTS token_version INTEGER NOT NULL DEFAULT 0` (`infra/migrations/013`).
  Las migraciones solo corren con el volumen vacío y el despliegue (local y CD) reconstruye solo: auth-service
  ejecuta el mismo ALTER (idempotente) antes de escuchar, para que la BD viva no quede sin login. Hasta que auth
  arranque, los otros servicios responden 503.
- **Claim:** `generateTokenPair(sub, email, role, tv)`; todos los emisores (register, login, refresh, SSO) leen
  `token_version`. Token sin `tv` (emitido antes) = 0.
- **Verificación:** `src/lib/token-version.ts`, copia por servicio (son paquetes separados, no hay librería común):
  `SELECT token_version, is_active FROM users WHERE id=$1` con `query_timeout` 3 s. Sin fila, inactivo o `tv`
  distinto → 401. Error de BD → 503 (cerrado, pero sin cerrar sesiones por un corte). Caché en memoria 10 s;
  un `tv` mayor que el cacheado fuerza relectura (login posterior a un cambio). `optionalAuth`: revocado o error = anónimo.
- **Ventana:** API ≤ 10 s; web ≤ 45 s. Expulsión a `/login?error=SessionRevoked` (mensaje ES/EN). `role` y `token_version` salen del mismo SELECT. Pool de credentials con `connectionTimeoutMillis`.
- **Web:** `GET /api/session-check` (servidor) llama `GET /auth/session` con el access token; responde
  `{revoked}`. Token vencido o a < 30 s de vencer, o red/5xx → `false` (lo resuelve la renovación). `SessionKeeper` lo consulta cada
  30 s y al volver a la pestaña. `/auth/session` va sin limitador por IP
  (la web es una sola IP, igual que `/refresh`); exige JWT firmado y la BD va cacheada.
- **Reversa:** revertir el commit; la columna sobra sin efecto.
