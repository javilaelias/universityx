# Tareas — cp1-modelo-academico

- [x] 1.1 `infra/migrations/014-programs.sql` + reflejo en `docs/02-database-schema.sql`.
- [x] 1.2 `program.repository.ts` + `program.controller.ts`; rutas `GET /api/programs` y `GET /api/programs/:slug`.
- [x] 1.3 `body_markdown` en el tipo `ContentItem` y en la respuesta de `GET /courses/:id`.
- [x] 1.4 Vitest `programs.test.ts`: solo publicadas; malla por ciclo; borrador sin `id`; 404; `body_markdown`.
- [x] 1.5 014 aplicada en pila aislada (`UX_PREFIX`) y verificada.
- [x] 1.6 Marcar 1.1–1.4 `[x]` en `carreras-piloto/tasks.md`.

## Cierre
Puerta de salida: `/code-review high` — 3 hallazgos. Corregido: `program_courses.course_id` pasó de CASCADE a RESTRICT (borrar un curso lo sacaba en silencio de las mallas) y `DELETE /courses/:id` responde 409 solo ante esa FK (nota de juvinqa: no confundir con la FK de insignias). Descartados por previos y fuera de alcance: `createModule` sin verificar dueño; `patchContent`/`patchModule` sin lista blanca de columnas (encolar antes de CP2/CP3). Sin UI: no aplica flujo de pantallas. Verificado: Vitest lms 128/128, tsc lms y web OK, 014 en pila aislada `uxcp1` (cadena completa, idempotente, CHECK y RESTRICT probados). juvinqa APROBADO.
