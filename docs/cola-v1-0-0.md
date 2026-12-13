# Cola de trabajo — UniversidadX

<!-- CONTRATO DE CIERRE — lo lee run-rollout.ps1 con un regex, no es decorativo.
     El ítem nace `- [ ]`. Al cerrarse, la MISMA línea pasa a `- [x]` con el resumen del cierre
     (cambiar `- [ ]` por `- [x]`).
     NO borres el checkbox, NO reescribas el ítem como prosa (un `- **MB6 …** — CERRADO` rompe
     el archivo) y NO lo muevas de sección. Si el detalle no entra en una línea, dejalo
     INDENTADO debajo del ítem; la narrativa larga va a ESTADO_PROYECTO.md, no acá.
     Por qué: el driver decide si la iteración avanzó contando `- [x]` y `- [ ]` al inicio de
     línea. Un ítem cerrado en prosa es, para el driver, un ítem que NO se cerró.  -->

Versión objetivo: **v1.0.0** (Propuesta A, 2026-12-04). Ámbito **comercial**. Plan fuente: `universidadx.md`.

**Plan pre-aprobado** por concilio en pasada única (5 + lente seguridad, APROBADO CON CAMBIOS ya aplicados aquí):
`openspec/changes/plan-v1-0-0/concilio.md`. Cada ítem abre su cambio OpenSpec con el concilio corto
`VEREDICTO: APROBADO (pre-aprobado: openspec/changes/plan-v1-0-0/concilio.md)`. Donde esta cola y `universidadx.md`
difieren, manda la cola. Un ítem que toque un contrato HTTP, un servicio o un stack fuera de lo que su bloque
describe se desvía y pasa por concilio propio. UX2 usa el `concilio.md` de su propio cambio.

Rutas prohibidas: .env, services/*/.env, android/app/google-services.json, backups/

Reglas para todos los ítems:
- Un ítem = un cambio OpenSpec y un commit. La primera línea de `proposal.md` es el `Riesgo:` que trae el ítem.
- Se conserva: contratos HTTP de servicios y BFF, datos de la BD de trabajo (volumen `ux_postgres_data`), marca
  `BRAND_*`, Android. `run.bat` y `docker-compose.staging.yml` se adaptan, no se reemplazan.
- La BD de trabajo no se borra: nunca `down -v` ni seeds sobre el proyecto por defecto. Para detener, `stop`.
- Tras cada ítem, en verde: Vitest de los servicios tocados, `npx tsc --noEmit` en `web` y la E2E afectada.
- Todo ítem de UI: i18n ES/EN (default ES), tema claro/oscuro, y smoke ES/EN + claro/oscuro + reduce-motion
  (juvinqa Nivel 2); el cierre dice qué flujo se manejó y qué se vio. Dev-server por ítem; Docker y Playwright
  completos en UX10.
- Puerta de salida según `Riesgo:`: mecánico → `/code-review low`; novedoso → `high`; seguridad → `high` +
  `/security-review`.
- Docker: antes de usarlo, `docker ps` debe responder en segundos. Si no responde o se cuelga, no se reintenta en
  bucle: el ítem deja la evidencia estática (`docker compose config`, tests, `tsc`), una fila en
  `PENDIENTES-USUARIO.md` con la prueba en vivo que falta y cierra diciendo "sin verificación en vivo".
- No es 001–011: el esquema base es `docs/02-database-schema.sql` y las migraciones son `infra/migrations/002`–`011`.
- Fuera de alcance: Android; emails desde lms/credentials; auditoría admin y revocar JWT al desactivar;
  `navigateFallback` de la PWA; `cd.yml`; SSO real; despliegue de la instancia de inducción y videos de cursoapp;
  fusionar o reescribir servicios; quitar MongoDB. Nada se despliega a un servidor remoto desde esta cola.

## Ítems

- [ ] M1 [manual]: destrabar Docker antes de UX1 — cerrar lo pesado, `wsl --shutdown`, abrir Docker Desktop, fijar la memoria de WSL/Docker en 8 GB (decidido 2026-12-04) y confirmar que `docker ps` responde en segundos.
      ⏸ bloqueado 2026-12-05 #c9fe56: [humano] crear %USERPROFILE%\.wslconfig con memory=8GB, wsl --shutdown, reabrir Docker Desktop y confirmar docker ps
- [x] UX1: compose liviano y build sin colgar — perfiles `ia` y `tools`, `web` sin depender de ai, build secuencial. Riesgo: mecánico — patrón de perfiles ya usado en staging, sin contrato de API. - cerrado 2026-12-05: UX1 compose liviano — perfiles ia/tools (10/14 servicios), web sin depender de ai (timeout 3 s y recomendaciones vacías), build de a uno con web al final y memoria de Node acotada, backup sin mongo; sin verificación en vivo (Docker saturado, pendiente en PENDIENTES-USUARIO.md)
      `ai-service`, `mongodb` y `mongo-express` → perfil `ia`; `pgadmin` → `tools`. Staging se alinea (hoy pone
      pgadmin y mongo-express en `tools`; ai y mongo pasan a `ia`). Quitar `ai-service` del `depends_on` de `web`
      (`docker-compose.yml:411`).
      Timeout obligatorio hacia ai con `AbortSignal.timeout` en `web/src/app/api/recommendations/[userId]/route.ts`
      y `web/src/app/api/dashboard/[userId]/route.ts`; sin ai devuelven recomendaciones vacías.
      Build secuencial (`COMPOSE_PARALLEL_LIMIT=1` o un `docker compose build <svc>` por servicio, `web` al final y
      solo) y `NODE_OPTIONS=--max-old-space-size` acotado en el build de `web`. Sin `mem_limit` por servicio, salvo
      que `docker stats` señale a uno concreto. `run.bat`, `CERO.*`, README y CI usan el mismo orden.
      `scripts/backup.sh` tolera que `mongodb` no esté levantado: respalda Postgres y sale con 0.
      Aceptación: `docker compose config --services` = 10 y con `--profile ia --profile tools` = 14;
      `docker compose -f docker-compose.yml -f docker-compose.staging.yml config` válido; `run.bat` levanta todo
      sano y la web responde en `WEB_PORT`; build de `web` completo con el pico de memoria citado (`docker stats`);
      dashboard sin ai con recomendaciones vacías y sin error en consola; con `--profile ia` vuelven.
      QA: juvinqa APROBADO
      docker compose config --services | wc -l → 10
      docker compose --profile ia --profile tools config --services | wc -l → 14
      docker compose -f docker-compose.yml -f docker-compose.staging.yml config -q → OK
      web: npx tsc --noEmit → exit 0
- [x] UX2: cerrar el visor de contenido y "marcar como visto" — código ya escrito en el commit `2766d3d`; faltan rebuild de `web`, E2E, puerta de salida, juvinqa y archivar. Riesgo: mecánico — concilio 2 ya hecho en su propio cambio. - cerrado 2026-12-05: UX2 visor de contenido (HLS/documento/enlace http(s), noopener) y "marcar como visto" con avance al 100 %; code-review low 1 nit corregido; sin verificación en vivo (Docker/M1, en PENDIENTES-USUARIO)
      Reusar `openspec/changes/visor-contenido-marcar-visto/` y su `concilio.md` (no se re-convoca; si el diff se
      desvía, vuelve a concilio). Enlaces externos solo http/https, con `rel="noopener noreferrer"`.
      Aceptación: la E2E `flujo-critico` llega al 100 % y al certificado con clics; la spec no usa `/api/progress`
      para completar contenido (queda solo el negativo del quiz, que espera 422); video HLS, documento y enlace
      probados; smoke ES/EN + tema; `tsc` y Vitest de lms verdes; cambio archivado.
      QA: juvinqa APROBADO
      web: npx tsc --noEmit → 0 · e2e: npx tsc --noEmit -p . → 0
      lms-service: npx vitest run → 4 files, 29 passed
- [x] UX3: i18n de las páginas del alumno — catálogo `courses`, quiz, perfil (badges), tickets, detalle de ticket y `NotificationBell.tsx`. Riesgo: mecánico — estándar de fábrica ya aprobado. - cerrado 2026-12-05: UX3 i18n ES/EN en catálogo, quiz, perfil, tickets, detalle y campana (cambio archivado ux3-i18n-paginas-alumno); sin verificación en vivo, E2E en UX10.
      Diccionario existente `web/src/lib/i18n.ts` (`t(key)`, clave `ux-lang`), default ES explícito. Fechas y
      números con `Intl` según idioma. Skill `i18n-sync` para las claves nuevas.
      La paridad de claves ya la da `tsc` (`i18n.ts:168`, `Record<keyof typeof es, string>`): el test nuevo solo
      comprueba que no haya valores vacíos en ES ni en EN.
      Aceptación: grep sin literales en español en esos archivos; ES↔EN sin recarga y persistente; default ES con
      `localStorage` vacío aunque el navegador esté en inglés; E2E `i18n-tema` ampliada a estas rutas.
      QA: juvinqa APROBADO
      web: npx tsc --noEmit → 0
      e2e: npx tsc --noEmit → 0
      e2e: npx playwright test i18n-dict → 1 passed
- [x] UX4: i18n del resto y controles en páginas públicas — instructor (panel, nuevo, editar), `verify/[id]`, `offline`, `sso-complete` y componentes compartidos con texto fijo. Riesgo: mecánico. - cerrado 2026-12-06: UX4 — i18n ES/EN del panel instructor, /verify, offline, sso-complete y dashboard; control de idioma y tema en las 7 páginas públicas; E2E de login con el control y de /verify sin sesión
      Control compacto compartido de idioma y tema en las páginas públicas (login, registro, recuperar,
      restablecer, `verify/[id]`, `offline`, `sso-complete`): hoy solo lo tiene el `Navbar` de
      `web/src/app/(app)/layout.tsx:12`. Mismo lugar en todas.
      Aceptación: las 19 páginas recorridas en EN sin restos en ES (lista con ruta y resultado); `/verify`
      cambia de idioma y de tema sin sesión, desde la UI; la E2E de login cambia el idioma con el control, no
      escribiendo en `localStorage`; `tsc` verde.
      QA: juvinqa APROBADO
      tsc web=0 e2e=0; i18n-dict 1 passed
      next dev :3399 → E2E login/verify/navegador-en: passed; recorrido EN 7 públicas sin ES
      páginas con sesión: solo estática, en vivo en UX10
- [x] UX5: tema por sistema y movimiento — default `prefers-color-scheme`, toggle que prevalece, transiciones sobrias y `prefers-reduced-motion`. Riesgo: mecánico. - cerrado 2026-12-06: UX5 tema por sistema (script anti-parpadeo + escucha de cambios), toggle `ux-theme` prevalece; transiciones 150–250 ms, feedback en marcar visto y modal; regla global reduce-motion; E2E tema-movimiento. Commit 10e821f.
      `web/src/components/ThemeScript.tsx` y `web/src/contexts/app-context.tsx`: sin preferencia guardada siguen
      al sistema (también el script anti-parpadeo, y escuchando cambios del sistema); el toggle guarda en
      `ux-theme` y prevalece. Skill `emil-design-eng`: transiciones < 300 ms (modal o drawer ≤ 500), feedback al
      enviar formularios y al marcar visto. Una sola regla global `@media (prefers-reduced-motion: reduce)`.
      Aceptación: sin preferencia, el tema sigue al sistema (E2E con `colorScheme` dark y light); con toggle,
      prevalece tras recargar y sin parpadeo; lista corta de transiciones con su duración en el cierre; con
      reduce-motion emulado, sin desplazamiento ni escala.
      QA: juvinqa APROBADO
      E2E_BASE_URL=http://localhost:3399 npx playwright test tema-movimiento i18n-tema -g "sistema|toggle|reduce|pública|verify|inglés" → 7 passed
      npx tsc --noEmit (web, e2e) → 0
- [x] UX8: tests mínimos de helpdesk y sync — Vitest con script `test`, rutas principales y auth; CI los corre. Riesgo: mecánico — patrón de lms y auth. - cerrado 2026-12-06: UX8: tests Vitest en helpdesk (14) y sync (9), base de datos simulada; `app.ts` separado de `server.ts`; `ci.yml` corre los 7 servicios Node. Riesgo: mecánico.
      BD mockeada como en `services/lms-service` y `services/auth-service`. La matriz `unit-tests` de
      `.github/workflows/ci.yml` pasa a los 7 servicios Node (hoy corre 4 y deja fuera a notification, que ya
      tiene tests). Va antes de UX6 porque UX6 necesita el Vitest de sync.
      Aceptación: ≥ 3 tests por servicio en verde; `ci.yml` ejecuta los 7; el código de producción no cambia
      salvo lo mínimo para inyectar la BD.
      QA: juvinqa APROBADO
      npm test helpdesk-service → 14 passed
      npm test sync-service → 9 passed
      npm test notification-service → 32 passed
      npx tsc --noEmit (helpdesk, sync, notification) → sin errores
- [x] UX6: JWT con algoritmo fijo y token interno — `algorithms: ['HS256']` en credentials, media, notification y sync; `/notifications/trigger` exige token. Riesgo: seguridad — auth y API interna. - cerrado 2026-12-06: UX6 — JWT con `algorithms: ['HS256']` en credentials/media/notification/sync; `/notifications/trigger` exige `X-Internal-Token` (SHA-256 + timingSafeEqual) enviado por auth y helpdesk; token en compose dev, staging `:?`, `.env.example`, ci-env.sh y obligatorio en production. Sin verificación en vivo.
      Middlewares: `services/credentials-service/src/middleware/auth.ts:14`,
      `services/media-service/src/middleware/auth.middleware.ts:21`,
      `services/notification-service/src/middleware/auth.ts:18`, `services/sync-service/src/middleware/auth.ts:17`.
      auth, lms, helpdesk y ai ya lo fijan: no se tocan por esto.
      `INTERNAL_SERVICE_TOKEN`: en el `environment` del compose para notification, auth y helpdesk (default solo
      de desarrollo), en `.env.example`, en `e2e/ci-env.sh` y con `:?` en staging. El valor real del servidor lo
      carga el usuario: fila `[manual]` en `PENDIENTES-USUARIO.md`. notification compara el SHA-256 de ambos
      valores con `timingSafeEqual`; el token nunca va a logs. Llamadores:
      `services/auth-service/src/controllers/password-reset.controller.ts:68` y
      `services/helpdesk-service/src/controllers/ticket.controller.ts:10` (y el test de auth que mira ese fetch).
      Aceptación: por servicio, un test que rechaza un token `alg: none` y otro firmado con HS512 y el mismo
      secreto; `/trigger` sin token o con token malo → 401, con token → 202; staging falla en `config` si falta
      el token; Vitest verdes; `/code-review high` + `/security-review`.
      QA: juvinqa APROBADO
      vitest: notification 40/40, auth 65/65, helpdesk 14/14, credentials 22/22, media 14/14, sync 12/12; tsc --noEmit 0 en los seis
      docker compose -f docker-compose.yml -f docker-compose.staging.yml config: rc=1 "falta INTERNAL_SERVICE_TOKEN"; con token rc=0
- [x] UX7: credenciales sin duplicados — migración `011` y emisión con `ON CONFLICT`. Riesgo: seguridad — emisión de credenciales verificables y cambio de esquema. - cerrado 2026-12-06: UX7 — migración 011 (un badge por curso, credencial más antigua conservada, índice único parcial) y emisión con ON CONFLICT y 409; aplicada a la BD de trabajo con respaldo.
      Causa real: `user_badges` ya tiene `UNIQUE(user_id, badge_id)`; lo que falta es UNIQUE por curso en
      `badges`, y el `ON CONFLICT DO NOTHING` de `credential.controller.ts:47` nunca choca.
      `infra/migrations/011-…sql`, idempotente, en este orden: 1) por curso, el `badges` más antiguo es el
      canónico; 2) de cada par usuario+curso con más de un `user_badges`, se borra el más nuevo (decisión del
      dueño: se conserva la credencial más antigua); 3) los `user_badges` restantes se re-apuntan al canónico;
      4) se borran solo los `badges` duplicados que ya no referencia nadie (`user_badges.badge_id` tiene
      `ON DELETE CASCADE`); 5) `CREATE UNIQUE INDEX IF NOT EXISTS` sobre `badges(course_id) WHERE course_id IS
      NOT NULL`.
      Emisión: `ON CONFLICT` en los dos INSERT (el de `badges` repite el predicado del índice), sin transacción.
      Se conserva el contrato: 409 "Credencial ya emitida".
      BD de trabajo: antes de aplicar la 011, `scripts/backup.sh` y comprobar que el `.dump` existe y no está
      vacío; citar cuántos duplicados había. Sin Docker, queda `[manual]` en `PENDIENTES-USUARIO.md`.
      `docs/06-despliegue.md`: comando de la 011 y aviso de que los ids borrados dejan de resolver en `/verify`.
      Aceptación: test de dos reclamos simultáneos → una sola credencial, contra un Postgres real descartable
      (no mockeado); 011 aplicada dos veces sin error sobre una BD con duplicados de prueba; 011 aplicada a la
      BD de trabajo con el respaldo citado; `/code-review high` + `/security-review`.
      QA: juvinqa APROBADO
      vitest credentials: 23 passed; pg real (UX_TEST_PG_URL): 2 passed — 4 reclamos → [201,409,409,409], 1 credencial
      011 x2 en BD de trabajo: rc=0; antes 6 badges (5 dup), 0 credenciales dup; después 1 badge, 6 credenciales
      respaldo: backups/ux-pg-2026-12-06_021813.dump (73303 B)
- [x] UX9: compose aislable y CERO real — sin `container_name`, URLs por nombre de servicio, volúmenes, red y puertos parametrizados. Riesgo: novedoso — topología de despliegue y datos de la BD de trabajo. - cerrado 2026-12-06: UX9 compose aislable — sin `container_name`, URLs por servicio, `UX_PREFIX`/puertos por variable, guardia de `down -v` en `CERO.*`, healthcheck de Postgres corregido; E2E de flujo crítico sin pasar por bug previo de lms (anotado en pendientes).
      URLs internas por nombre de servicio (`postgres`, `auth-service`…) en `docker-compose.yml`, staging,
      `infra/pgadmin-servers.json`, `e2e/ci-env.sh`, `docs/06-despliegue.md`, `run.bat` y `CERO.*`. Volúmenes y
      red con nombre por variable y default igual al actual (`ux_…`): la BD de trabajo no cambia de volumen.
      Puertos del host por variable con default igual al actual (sin `!override`).
      Clon limpio: los `.env` de los servicios los genera `e2e/ci-env.sh`, parametrizado (origen, puerto); no se
      crean plantillas nuevas. `JWT_SECRET` es obligatorio en los 7 servicios Node y no viene del compose.
      Prueba aislada: proyecto y prefijo de volumen propios, web y Postgres publicados en puertos libres (la E2E
      escribe en Postgres desde el host, `e2e/tests/helpers.ts:47`), con el stack de trabajo detenido (`stop`).
      `CERO.*` se niega a hacer `down -v` si el volumen resuelto es `ux_postgres_data`, salvo confirmación
      explícita del usuario; el agente nunca la da. Los scripts que hacen `docker inspect ux_postgres` pasan a
      `docker compose ps/exec`; `run.bat` deja de filtrar por nombre de contenedor. `CERO.ps1` se guarda en
      UTF-8 con BOM (PowerShell 5.1) y sin texto roto.
      Aceptación: conteo de filas de `users` y `courses` de la BD de trabajo igual antes y después, mismo
      volumen; en un clon limpio (carpeta temporal) `CERO` levanta sano, aplica esquema base + 002–011 sobre BD
      vacía y la E2E de flujo crítico pasa contra él; al terminar, `down -v` solo de ese proyecto; staging
      `config` válido; `run.bat` sigue levantando el stack de trabajo; `/code-review high`.
      QA: juvinqa APROBADO
      docker compose config -q → OK (base y staging)
      clon limpio uxcero: ./CERO.sh rc=0, 10/10 healthy, migraciones 002–011 aplicadas
      playwright (aislada) → 13 passed, 2 failed (previos: lms enrolled, selector Create ticket)
      BD trabajo users|41 courses|5 antes = después, volumen ux_postgres_data
- [x] UX10: cierre v1.0.0 — CERO aislado, E2E completa y smoke de las 19 rutas; notas de versión y ESTADO compactado. Riesgo: mecánico. - cerrado 2026-12-06: UX10 cierre v1.0.0 — CERO aislado en clon limpio (rc=0, 10/10 healthy, 002–011), E2E 19/19 con smoke de 19 rutas ES/EN × claro/oscuro × reduce-motion, fix lms JWT opcional y fix «Editar curso», notas `docs/08-notas-v1.0.0.md`, ESTADO compactado, PENDIENTES depurado, mv.json v1_0 sin desarrollo, plan-v1-0-0 archivado. Riesgo: mecánico.
      Smoke ES/EN, claro/oscuro y reduce-motion en las 19 rutas. `docs/08-notas-v1.0.0.md`.
      `ESTADO_PROYECTO.md` compactado (< ~12 KB, hallazgos resueltos fuera, pendientes de Propuesta B listados).
      `PENDIENTES-USUARIO.md` depurado. Archivar `openspec/changes/plan-v1-0-0/`. `mv.json`: comercial, `v1_0`,
      `en_desarrollo: false`. La presentación de portafolio de `v1_0` ya existe (2026-10-22): no se ofrece.
      Aceptación: los tres checks de "Cierre de lote" de `ESTADO_PROYECTO.md` en `[x]` con evidencia (comando y
      resultado); Vitest, `tsc` y E2E Playwright en verde.
      QA: juvinqa APROBADO
      ./CERO.sh (uxcero) → rc=0, 10/10 healthy, 23 tablas
      npx playwright test (E2E_BASE_URL=:3390) → 19 passed
      npx vitest run (lms) → 33 passed; npx tsc --noEmit (web) → rc=0
      ./CERO.sh --reset --yes → solo uxcero_*; ux_postgres_data intacto
- [ ] M2 [manual]: actualizar la copia `universityx` de la PC del cuarto (`git pull`) tras el push del 2026-12-04 y otra vez al cerrar v1.0.0; si GitHub no responde allá, desde esta PC.
      ⏸ bloqueado 2026-12-06 #db37a3: [humano] correr git pull en la copia universityx de DESKTOP-S1F6S95 tras el push de v1.0.0 del driver
- [ ] M3 [manual]: smoke en navegador real de los pendientes ya listados en `PENDIENTES-USUARIO.md` (recuperar contraseña, endurecer-auth, inducción con usuario nuevo) sobre la BD de trabajo, ES/EN y claro/oscuro.
      ⏸ bloqueado 2026-12-06 #ce9c1f: [humano] hacer a mano el smoke en navegador real (recuperar contraseña, endurecer-auth, inducción con usuario nuevo) en ES/EN y claro/oscuro sobre la BD de trabajo
