-- =============================================================================
-- Migración 011: una insignia (badges) por curso y una credencial por usuario+curso
-- =============================================================================
-- `user_badges` ya tiene UNIQUE(user_id, badge_id), pero `badges` no tenía UNIQUE
-- por curso: dos reclamos simultáneos creaban dos `badges` del mismo curso y dos
-- credenciales para el mismo usuario. Esta migración limpia los duplicados y crea
-- el índice único parcial que usa el ON CONFLICT de credentials-service.
--
-- Orden: 1) por curso, el `badges` más antiguo es el canónico; 2) por usuario+curso
-- se conserva el `user_badges` más antiguo y se borra el resto; 3) los restantes se
-- re-apuntan al canónico; 4) se borran los `badges` duplicados sin referencias;
-- 5) índice único parcial.
-- Los ids de `user_badges` borrados dejan de resolver en /verify (404).
-- Idempotente y en una transacción: en una BD ya creada se aplica a mano
-- (ver docs/06-despliegue.md), con respaldo previo.
-- =============================================================================

BEGIN;

-- 1) Canónico por curso: el más antiguo (empate: el menor id).
CREATE TEMP TABLE ux011_badge_canon ON COMMIT DROP AS
SELECT id,
       first_value(id) OVER (PARTITION BY course_id
                             ORDER BY created_at ASC NULLS LAST, id ASC) AS canonical_id
FROM   badges
WHERE  course_id IS NOT NULL;

-- 2) Por usuario+curso, se conserva la credencial más antigua.
DELETE FROM user_badges ub
USING (
    SELECT ub2.id,
           row_number() OVER (PARTITION BY ub2.user_id, b.course_id
                              ORDER BY ub2.issued_at ASC NULLS LAST, ub2.id ASC) AS rn
    FROM   user_badges ub2
    JOIN   badges b ON b.id = ub2.badge_id
    WHERE  b.course_id IS NOT NULL
) d
WHERE ub.id = d.id AND d.rn > 1;

-- 3) Las credenciales restantes apuntan al badge canónico (tras 2 no puede haber
--    dos filas del mismo usuario en un curso, así que UNIQUE(user_id, badge_id) no choca).
UPDATE user_badges ub
SET    badge_id = c.canonical_id
FROM   ux011_badge_canon c
WHERE  ub.badge_id = c.id AND c.id <> c.canonical_id;

-- 4) Badges duplicados que ya no referencia nadie. Sus metadatos se descartan: los
--    duplicados nacen del mismo INSERT de la emisión, con los mismos datos del curso.
DELETE FROM badges b
USING  ux011_badge_canon c
WHERE  b.id = c.id AND c.id <> c.canonical_id
  AND  NOT EXISTS (SELECT 1 FROM user_badges ub WHERE ub.badge_id = b.id);

-- 5) Un badge por curso (el predicado lo repite el ON CONFLICT de la emisión).
CREATE UNIQUE INDEX IF NOT EXISTS uq_badges_course_id ON badges(course_id)
    WHERE course_id IS NOT NULL;

COMMIT;
