-- Migración 015: constancia de aceptación del aviso de privacidad (DS 016-2024-JUS: consentimiento demostrable).
-- Idempotente; auth-service aplica las mismas sentencias al arrancar para las BD ya creadas.
-- ON DELETE CASCADE: desactivar la cuenta conserva la constancia; borrarla (cancelación ARCO) la elimina.
CREATE TABLE IF NOT EXISTS privacy_consents (
  id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id        UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  notice_version VARCHAR(20) NOT NULL,
  accepted_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_privacy_consents_user ON privacy_consents(user_id);
