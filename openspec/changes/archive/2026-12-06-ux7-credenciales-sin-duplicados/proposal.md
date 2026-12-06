Riesgo: seguridad — emisión de credenciales verificables y cambio de esquema.

# UX7 — Credenciales sin duplicados

Alcance: solo el ítem UX7 de `cola-trabajo.md`. Plan pre-aprobado (`openspec/changes/plan-v1-0-0/concilio.md`).

## Por qué
`user_badges` ya tiene `UNIQUE(user_id, badge_id)`, pero `badges` no tiene UNIQUE por curso: el
`ON CONFLICT DO NOTHING` del INSERT de `badges` (`credential.controller.ts`) nunca choca. Dos reclamos
simultáneos crean dos `badges` del mismo curso y dos credenciales para el mismo usuario.

## Qué cambia
- `infra/migrations/011-badges-unique-course.sql`, idempotente y en una transacción: 1) por curso, el `badges`
  más antiguo es el canónico; 2) por usuario+curso con más de un `user_badges`, se conserva el más antiguo y se
  borra el resto (decisión del dueño); 3) los `user_badges` restantes se re-apuntan al canónico; 4) se borran los
  `badges` duplicados sin referencias; 5) `CREATE UNIQUE INDEX IF NOT EXISTS` sobre `badges(course_id) WHERE
  course_id IS NOT NULL`.
- Emisión: `ON CONFLICT (course_id) WHERE course_id IS NOT NULL DO NOTHING` en `badges` y
  `ON CONFLICT (user_id, badge_id) DO NOTHING` en `user_badges`; si el segundo no inserta → 409. Sin transacción.
- `docs/06-despliegue.md`: comando de la 011 y aviso de que los ids borrados dejan de resolver en `/verify`.
- Test contra Postgres real descartable (se salta sin `UX_TEST_PG_URL`).

## Contratos
Sin cambios: 201 al emitir, 409 "Credencial ya emitida". Un id de credencial duplicada borrada responde 404.

## Reutilización
`pg` y `vitest` ya instalados; imagen `postgres:16-alpine` ya usada por el compose. Nada nuevo.

## Fuera de alcance
Auditoría admin, revocación, CI con Postgres de servicio.
