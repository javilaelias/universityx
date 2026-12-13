-- Migración 013: versión del access token (revocación inmediata).
-- Idempotente; auth-service aplica el mismo ALTER al arrancar para las BD ya creadas.
ALTER TABLE users ADD COLUMN IF NOT EXISTS token_version INTEGER NOT NULL DEFAULT 0;
