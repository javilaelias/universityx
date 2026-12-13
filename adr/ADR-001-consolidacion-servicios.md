# ADR-001 — Consolidación de servicios: de 8 a 4

**Estado:** aceptada · **Fecha:** 2026-12-13
**Aprobación:** concilio del plan, `openspec/changes/plan-v2-0-0/concilio.md`.

## Contexto

Ocho microservicios comparten una sola BD PostgreSQL y cada uno cuesta un proceso, una imagen y un job de
CI. No hay gateway: el APK instalado usa fijos los puertos 4001, 4002, 4003 y 4005.

## Decisión

Quedan **auth, lms, credentials y media**. notification (UC7), helpdesk (UC8) y sync (UC9) pasan a módulos
de lms (`src/modules/<nombre>/`); ai-service, MongoDB y mongo-express salen (UC10). Un commit por ítem,
desplegable solo.

- **Puertos:** lms escucha en 4002 y compose publica en él además `NOTIFICATION_PORT` (4003),
  `HELPDESK_PORT` (4004) y `SYNC_PORT` (4005). Las rutas no chocan.
- **URLs:** `*_SERVICE_URL` conserva el nombre y pasa a `http://lms-service:4002`, en web **y en auth**
  (`docker-compose.yml` y `docker-compose.staging.yml`).
- **Express:** los tres módulos se montan antes del `express.json` global (200 KB) y del router `/api` (su
  `apiLimit` atraparía `/api/tickets`), cada uno con su parser (sync: 1 MB), 404 y errores `{message}`.
  `GET /health` responde `lms-service` en los cuatro puertos.
- **Worker BullMQ:** dentro del proceso de lms, arrancado en `server.ts` (cola `notifications`, concurrencia
  5). helpdesk y la matrícula encolan en proceso; auth sigue por HTTP con `INTERNAL_SERVICE_TOKEN`.
- **Env:** lms suma `SMTP_*`, `WEB_BASE_URL`, `FCM_CREDENTIALS_FILE`, `INTERNAL_SERVICE_TOKEN` y `BRAND_*`.
  En dev se copian de `services/notification-service/.env` (sin `PORT`, sin commitear); en staging se mueve
  el bloque del compose y el montaje de `fcm.json`.

## Cambios fuera del código de los módulos

- **Cada fusión (UC7–UC9):** sacar el servicio de las matrices de `ci.yml` (`node-services`, `unit-tests`,
  `docker-build`) y del build de `e2e`; de la matriz de `cd.yml` (triggers intactos); de `depends_on` de web
  (queda auth, lms, credentials, media); de `docker-compose.staging.yml` (puerto `!override` en lms); de
  `run.bat`, `CERO.ps1`, `CERO.sh`, `e2e/ci-env.sh`, `scripts/status-test.ps1`, `.github/dependabot.yml`,
  `.github/pull_request_template.md`, `.env.example`, `README.md` y `docs/06-despliegue.md`.
- **UC7:** el `depends_on` de helpdesk pasa de notification a lms (desaparece en UC8).
- **UC9:** las fixtures `sync-service/src/__tests__/contract/` se mueven con el módulo y se actualiza su ruta
  en `android/app/build.gradle.kts` y `SyncContractTest.kt` (CI no corre esos tests: correrlos a mano).
- **UC10:** antes de borrar, export de `ux_mongo_data` a `backups/`; quitar job `ai-service` de `ci.yml`,
  variables `MONGO_*` de staging, `infra/mongo-init.js`, MongoDB de `backup.sh`/`restore.sh` y la IA de la web
  (`api/dashboard/[userId]`, `api/recommendations/[userId]`, `IntelligentDashboard.tsx`).
- **Huérfanos:** `cd.yml` usa `--remove-orphans`; `desplegar-local.ps1` no. En cada fusión, antes del
  despliegue local, `docker rm -f universidadx-<servicio>-1` (no toca volúmenes): si no, el puerto sigue
  ocupado y el worker viejo consume la cola. Pruebas solo en pila aislada (`UX_PREFIX`).

## Memoria e imágenes (antes: `docker stats` en reposo y `docker images`, 2026-12-13)

| Servicio | MiB | Imagen MB | Después |
|---|---|---|---|
| lms | 32,7 | 344 | absorbe los tres |
| notification / helpdesk / sync | 37,5 / 26,2 / 26,7 | 352 / 254 / 342 | se retiran |
| auth / credentials / media | 36,1 / 34,9 / 34,2 | 347 / 360 / 538 | sin cambio |
| ai / mongodb / mongo-express (perfil `ia`, apagado) | no medida | 299 / 1180 / 295 | se retiran |

Los 7 servicios Node suman 228 MiB. **Estimado, no medido:** lms fusionado en 45–65 MiB (58–78 menos que
los 123 MiB de los cuatro). UC10 mide el "después". Las imágenes comparten capas: sumarlas sobrestima.

**Después (UC10, `docker stats`, pila aislada tras E2E y QA):** lms 49,9 MiB · auth 39,8 · credentials 40,9 ·
media 29,3. Imágenes: lms 442 MB · auth 347 · credentials 360 · media 538.

## Reversa

Antes de UC7: `git tag pre-consolidacion` y `scripts/backup.sh`. Para volver: `git revert` de las fusiones y
`docker compose up -d --build --remove-orphans`; no hay migraciones y nunca `down -v`. Desde UC10, `restore.sh` usa solo el volcado
de PostgreSQL; el export de MongoDB (`backups/ux-mongo-*.archive.gz`) se restaura a mano con `mongorestore`.

## Alternativas consideradas

- Dejar los 8 — nada se rompe, pero sobran imágenes, jobs y `.env` para una sola BD.
- Gateway delante — agrega un proceso y no quita ninguno.
- Alias DNS con los nombres viejos — obliga a cuatro `listen`; el mapeo de compose basta.
- Fusionar también auth, credentials y media — auth es la frontera de seguridad y media transcodifica.

## Consecuencias

Menos procesos, imágenes y configuración. A cambio, una falla en el worker, sync o helpdesk tumba también
los cursos, y se despliegan y escalan juntos.
