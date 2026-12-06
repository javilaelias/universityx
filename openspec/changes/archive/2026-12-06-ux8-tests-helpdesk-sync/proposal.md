Riesgo: mecánico — patrón de tests de lms y auth (Vitest + supertest + BD mockeada), sin tocar contratos HTTP.

# UX8 — tests mínimos de helpdesk y sync

Alcance: solo el ítem UX8 de `cola-trabajo.md`.

## Qué cambia
- `helpdesk-service` y `sync-service`: devDependencies `vitest`, `supertest`, `@types/supertest` (mismas que lms/auth),
  script `test: vitest run` y `vitest.config.ts` con el env de prueba.
- Código de producción, lo mínimo para inyectar la BD: el `app` de Express sale de `server.ts` a `app.ts`
  (mismo patrón que lms); `server.ts` solo conecta a la BD y escucha. Rutas, middlewares y respuestas no cambian.
- Tests con `../db/postgres` mockeado (y el repositorio en helpdesk): health, auth 401, rutas principales,
  permisos de staff, validación 400, 404 y error de BD.
- `.github/workflows/ci.yml`: la matriz `unit-tests` pasa a los 7 servicios Node (suma notification, helpdesk, sync).

## Reutilización
Patrón y configuración de `services/lms-service` (vitest.config, mocks con `vi.mock`, JWT firmado en el test).
Sin librerías nuevas al repo: las mismas versiones de vitest/supertest que ya usan los demás servicios.

## Fuera de alcance
Tests de integración con PostgreSQL real; cambiar comportamiento de los servicios.

## Verificación
`npm test` y `npx tsc --noEmit` en helpdesk, sync y notification; `npx tsc --noEmit` en `web` (no se toca).
