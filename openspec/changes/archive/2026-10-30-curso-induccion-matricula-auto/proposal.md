# Curso de inducción con matrícula automática (v1.1, ítem 2)

## Qué
- Migración 010: `courses.induction_since TIMESTAMPTZ NULL` (NULL = no es inducción).
- lms-service: `PATCH /api/admin/courses/:id/induction {induction:boolean}` (solo admin). Marcar fija `induction_since = NOW()`.
- Matrícula automática en lms-service (sin contrato nuevo con auth-service): `ensureInductionEnrollments(userId)`
  corre al consultar `GET /enrollments` y `GET /dashboard`; inserta (idempotente, `ON CONFLICT DO NOTHING`)
  una matrícula en cada curso publicado con `induction_since` no nulo y `users.created_at >= induction_since`.
- Dashboard: `course_progress` trae `is_induction` y ordena la inducción incompleta primero; la web la muestra fija arriba con insignia.
- Web `/admin`: botón "Marcar/Quitar inducción" por curso (i18n ES/EN).

## Decisiones
- Reuso: tabla `enrollments`, `requireRole('admin')`, `proxyAdmin`; sin librerías nuevas.
- Sin barrido retroactivo: la regla `created_at >= induction_since` excluye usuarios previos al marcado.
- Un usuario que se desmatricula de una inducción vuelve a quedar matriculado en la siguiente consulta (es obligatoria).
