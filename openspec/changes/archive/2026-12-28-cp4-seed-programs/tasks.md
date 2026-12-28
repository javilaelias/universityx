# Tareas — cp4-seed-programs

- [x] 1 `src/scripts/seed-programs.ts` + npm `seed:programs` (validación, transacción, upserts, `--publish`, caché).
- [x] 2 Vitest con BD simulada: plan inválido no escribe; SQL idempotente (ON CONFLICT); `--publish`; malla reemplazada por carrera; error a mitad → rollback.
- [x] 3 `npm run typecheck` y Vitest de lms en verde.
- [x] 4 Pila aislada `uxcero`: seed dos veces sin duplicar, `--publish`, malla completa por `GET /api/programs/:slug`.
- [x] 5 Marcar 4.1 en `carreras-piloto/tasks.md`.

## Cierre
Puerta de salida: /code-review high — 1 hallazgo, 0 corregidos, 1 descartado: GET /courses/:id expone body_markdown a no matriculados (previo y fuera del diff, ya anotado en CP3; arreglarlo cambia el contrato de lms → concilio propio). Sin UI: se verificó en uxcero seed ×2 sin duplicar (3 carreras, 111 cursos, 171 filas), --publish y malla por GET /api/programs/:slug (10 ciclos × 57 cursos, coming_soon, sin ids). juvinqa APROBADO (rollback probado en Postgres real).
