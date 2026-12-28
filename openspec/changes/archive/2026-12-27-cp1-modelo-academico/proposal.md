Riesgo: novedoso — esquema de BD nuevo (migración 014) y contrato HTTP nuevo de lectura en lms-service.

# CP1 — modelo académico (subcambio de `carreras-piloto`, tareas 1.1–1.4)

## Por qué
Las carreras piloto necesitan representarse en el LMS: carreras, malla por ciclo y cursos compartidos.

## Qué cambia
- `infra/migrations/014-programs.sql` (aditiva, idempotente): `programs`, `program_courses`,
  `content_items.body_markdown`, `courses.source`; reflejada en `docs/02-database-schema.sql`.
- lms-service: `GET /api/programs` y `GET /api/programs/:slug` (públicos, solo lectura, con caché Redis),
  estados `available|in_review|coming_soon`, `id` solo en `available`; 404 si no existe o no está publicada.
- `GET /courses/:id` devuelve `body_markdown` en los ítems (ya sale por `SELECT *`; se tipa y se prueba).

## Reutilización
Patrón de controlador/repositorio/caché de `course.controller.ts`; sin dependencias nuevas.

## Fuera de alcance
Importador (CP2), web (CP3), seeds y BD de trabajo (CP4). El filtro de `is_published` en `GET /courses/:id`
(riesgo previo anotado en el diseño del padre).
