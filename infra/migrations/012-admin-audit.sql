-- =============================================================================
-- Migración 012: auditoría de acciones de administración (alta, rol, activar/desactivar)
-- =============================================================================
-- Sin claves foráneas a `users`: el rastro debe sobrevivir al usuario.
-- Idempotente. En una BD ya creada se aplica a mano (ver docs/06-despliegue.md).
-- =============================================================================

BEGIN;

CREATE TABLE IF NOT EXISTS admin_audit_log (
    id          BIGSERIAL    PRIMARY KEY,
    actor_id    UUID         NOT NULL,
    action      VARCHAR(30)  NOT NULL
                CHECK (action IN ('user.create', 'user.role_change', 'user.activate', 'user.deactivate')),
    target_id   UUID         NOT NULL,
    before_data JSONB,
    after_data  JSONB,
    ip          VARCHAR(45),
    created_at  TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_admin_audit_log_created ON admin_audit_log (created_at DESC, id DESC);

COMMIT;
