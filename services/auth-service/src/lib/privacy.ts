// Versión vigente del aviso de privacidad del registro. Debe coincidir con web/src/lib/privacy.ts.
// Si cambia el texto del aviso (claves register.privacy_* de la web), se sube esta versión en ambos lados
// y se copia el texto nuevo en docs/legal/politica-privacidad.md: la constancia guarda solo la versión.
export const PRIVACY_NOTICE_VERSION = '2026-12-28';

// Migración 015, aplicada al arrancar (initdb no corre sobre un volumen con datos).
export const PRIVACY_CONSENTS_DDL = [
  `CREATE TABLE IF NOT EXISTS privacy_consents (
     id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
     user_id        UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
     notice_version VARCHAR(20) NOT NULL,
     accepted_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
   )`,
  'CREATE INDEX IF NOT EXISTS idx_privacy_consents_user ON privacy_consents(user_id)',
];
