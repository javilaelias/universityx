-- =============================================================================
-- Migración 010: Cursos de inducción con matrícula automática
-- =============================================================================
-- induction_since NULL = curso normal. Con fecha, los usuarios creados desde esa
-- fecha quedan matriculados (lms-service lo hace al consultar matrículas/dashboard).
-- Idempotente: en una BD ya creada se aplica a mano (ver docs/06-despliegue.md).
-- =============================================================================

ALTER TABLE courses ADD COLUMN IF NOT EXISTS induction_since TIMESTAMPTZ;

CREATE INDEX IF NOT EXISTS idx_courses_induction ON courses(induction_since)
    WHERE induction_since IS NOT NULL;
