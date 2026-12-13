Riesgo: novedoso — fusiona sync-service en lms conservando el contrato HTTP que consume el APK; rompe Android si falla.

# UC9 — sync como módulo de lms

## Por qué
Tercer paso de ADR-001 (`adr/ADR-001-consolidacion-servicios.md`): de 8 a 4 servicios.

## Qué cambia
- `services/sync-service/src/{controllers,routes}` pasa (`git mv`) a `services/lms-service/src/modules/sync/`,
  montado en `/sync` **antes** del `express.json` global (200 KB) y del router `/api`, con parser propio de 1 MB,
  404 y errores `{message}`. `requireAuth` es el de `modules/notification/middleware/auth` (mismos status y mensajes).
- Usa el `pool` de lms. `GET /sync/status` queda envuelto (`.catch(next)`): hoy un fallo de BD es un rechazo sin
  capturar que, ya dentro de lms, tumbaría cursos, avisos y tickets.
- El recálculo de avance se hace al final del lote, una vez por contenido, y se espera (`await`): con el `pool` compartido (timeout 5 s), 200 recálculos sueltos podrían
  dejar sin conexión a cursos y tickets.
- compose y staging publican `SYNC_PORT` (4005) hacia lms; `SYNC_SERVICE_URL` apunta a lms.
- Fixtures de UC9a: `git mv` sin tocar contenido; se actualiza su ruta en `android/app/build.gradle.kts`,
  `SyncContractTest.kt` y el comentario de `SyncApi.kt`.
- El servicio sale de CI (incluida `SYNC_SERVICE_URL`), CD (matriz; triggers intactos), dependabot, plantilla de PR,
  `run.bat`, `CERO.*`, `e2e/ci-env.sh`, `scripts/status-test.ps1` y docs.

## No cambia
Rutas, status y cuerpos de `/sync/*`, SQL, BD, `JWT_SECRET` (en dev, lms y sync usan el mismo valor: hash igual),
APK instalado (puerto 4005). Cambios a propósito: `/health` en 4005 responde `lms-service`; se suman cabeceras de
helmet/CORS; ya no se escribe una línea de log por petición; fallo de BD en `/status` → 500 `{message}`; los 400 (JSON mal formado) y 413 (> 1 MB) pasan de HTML a `{message}`.
Reversa: la de ADR-001.

Fuera de alcance (previo): `web/src/app/api/sync/route.ts` hace POST a `/sync` (no existe, 404 antes y después).

## Reutilización
Código movido; `requireAuth` y patrón de módulo de UC7/UC8. Sin dependencias nuevas.
