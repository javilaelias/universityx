# Cola de trabajo — UniversidadX

<!-- CONTRATO DE CIERRE — lo lee run-rollout.ps1 con un regex, no es decorativo.
     El ítem nace `- [ ]`. Al cerrarse, la MISMA línea pasa a `- [x]` con el resumen del cierre
     (cambiar `- [ ]` por `- [x]`).
     NO borres el checkbox, NO reescribas el ítem como prosa (un `- **MB6 …** — CERRADO` rompe
     el archivo) y NO lo muevas de sección. Si el detalle no entra en una línea, dejalo
     INDENTADO debajo del ítem; la narrativa larga va a ESTADO_PROYECTO.md, no acá.
     Por qué: el driver decide si la iteración avanzó contando `- [x]` y `- [ ]` al inicio de
     línea. Un ítem cerrado en prosa es, para el driver, un ítem que NO se cerró.  -->

Versión objetivo: **v2.0.0, fase C — solo lotes 0 y 1** (2026-12-13). Ámbito **comercial**, white-label. Plan fuente:
`D:\JuvinFactory\triaje\prompts-fase-c\universidadx.md`. Cola anterior: `docs/cola-v1-0-0.md`.

**Plan pre-aprobado** por concilio en pasada única (5 + lentes seguridad y planificación, APROBADO CON CAMBIOS ya
aplicados aquí): `openspec/changes/plan-v2-0-0/concilio.md`. Cada ítem abre su cambio OpenSpec con el concilio corto
`VEREDICTO: APROBADO (pre-aprobado: openspec/changes/plan-v2-0-0/concilio.md)`, salvo los `[requiere concilio]`
(concilio propio). Donde esta cola y el plan fuente difieren, manda la cola. Un ítem que toque un contrato HTTP, un
servicio o un stack fuera de lo que su bloque describe se desvía y pasa por concilio propio.

Rutas prohibidas: .env, services/*/.env, android/app/google-services.json, android/keystore*, backups/

Reglas para todos los ítems:
- Un ítem = un cambio OpenSpec y un commit. La primera línea de `proposal.md` es el `Riesgo:` que trae el ítem.
- Orden: lote 0 completo, después lote 1 en el orden escrito (UC6 primero).
- Se conservan: puertos publicados 4001/4002/4003/4005 (Android los tiene fijos en `NetworkModule.kt` hasta UC2 y el
  APK instalado los sigue usando), rutas HTTP de cada servicio, `*_SERVICE_URL` de `web/src/app/api/**`, datos de la
  BD de trabajo (volumen `ux_postgres_data`), marca `BRAND_*`. `run.bat`, `CERO.*` y `docker-compose.staging.yml`
  se adaptan, no se reemplazan.
- La BD de trabajo no se borra: nunca `down -v` ni seeds sobre el proyecto por defecto. Para detener, `stop`.
  Pruebas de consolidación (UC7–UC10, UC4b): pila aislada con `UX_PREFIX`/puertos propios (patrón de UX9 y `CERO`).
- Tras cada ítem, en verde: Vitest de los servicios tocados, `npx tsc --noEmit` en `web`, E2E del flujo crítico
  afectada; Android: `./gradlew assembleDebug` (desde UC1a).
- Todo ítem de UI (web o Android): ES/EN (default ES), tema claro/oscuro, reduce-motion; smoke ES/EN + claro/oscuro
  + reduce-motion (juvinqa Nivel 2); el cierre dice qué flujo se manejó y qué se vio. Capturas en emulador/teléfono:
  `[manual]` (no bloquean).
- Puerta de salida según `Riesgo:`: mecánico → `/code-review low`; novedoso → `high`; seguridad → `high` +
  `/security-review`.
- Docker: antes de usarlo, `docker ps` debe responder en segundos. Si no responde, no se reintenta en bucle: evidencia
  estática (`docker compose config`, tests, `tsc`), fila en `PENDIENTES-USUARIO.md` y cierre "sin verificación en vivo".
- El push del driver dispara `.github/workflows/cd.yml` (deploy a staging): ningún ítem cambia sus triggers ni lo
  dispara para probar; los cambios de workflows se validan con `actionlint`.
- Esquema: base `docs/02-database-schema.sql`, migraciones `infra/migrations/002`–`011`; las nuevas empiezan en `012`.
- Secretos solo por variable (comentada en `.env.example`, tests con valor de prueba); cargar el valor real es `[manual]`.
- **Fuera de alcance (pospuesto hasta UM1, primer cliente):** lote 2 multi-tenant (UC11–UC13) y lote 3 SSO OIDC,
  SCORM/xAPI, reportes de cumplimiento y cierre v2.0.0 (UC14–UC17). Nota para entonces: auth-service ya tiene SSO
  SAML/OIDC por institución (`infra/migrations/006-sso.sql`, `sso.controller.ts`): UC14 parte de ahí. Tampoco: la
  inducción MEF, despliegues a servidores remotos, push a mano.

## Lote 0 — lo de B pendiente

- [x] UC0: dashboard revienta con tareas pendientes [requiere concilio] — hallado en el smoke M3 (2026-12-13): un usuario nuevo matriculado por inducción abre `/dashboard` y la web muestra "Application error" (`TypeError: e.getTime is not a function`). `GET /api/dashboard/:userId` devuelve `pendingTasks[].dueDate` (y `lastAccessedAt`) como texto ISO y `web/src/components/dashboard/IntelligentDashboard.tsx:20,31,98` llama `date.getTime()`. Convertir con `new Date(...)` en un solo punto (al recibir la respuesta) para todos los campos fecha. Riesgo: mecánico — bug. - cerrado 2026-12-13: UC0 — dashboard sin crash con tareas pendientes (fechas convertidas en `useDashboard` y nombres de campo alineados con lms-service); E2E `dashboard-tareas` y `flujo-critico` en verde; cambio `uc0-dashboard-fechas` archivado.
      Aceptación: test (Vitest o E2E) con un usuario que tiene una tarea pendiente → dashboard renderiza; smoke ES/EN + claro/oscuro con un usuario de inducción nuevo (ver la insignia de inducción, que el crash impidió ver en M3).
      QA: juvinqa APROBADO
- [x] UC1a: wrapper de Gradle y CI Android — versionar `android/gradlew`, `gradlew.bat` y `gradle/wrapper/gradle-wrapper.jar` (Gradle 8.9, el de `ci.yml`) y cambiar el job `android` de `.github/workflows/ci.yml` a `./gradlew assembleDebug`. Riesgo: mecánico. - cerrado 2026-12-13: UC1a — wrapper Gradle 8.9 (checksum verificado) y CI con `./gradlew assembleDebug`; el APK debug compila tras arreglar `useAndroidX`, manifest, ícono, dependencia y código muerto (`uc1a-gradle-wrapper`).
      Aceptación: `./gradlew assembleDebug` local (si hay JDK; si no, fila en PENDIENTES) y `actionlint` limpio. El jar sale de `gradle wrapper` o de la distribución oficial, con checksum verificado.
      QA: juvinqa APROBADO
      `./gradlew clean assembleDebug --no-build-cache` → BUILD SUCCESSFUL, 43/43 tareas
      `actionlint -shellcheck= .github/workflows/ci.yml` → sin hallazgos
- [x] UC1b: Android al estándar ES/EN y tema noche — extraer los 14 `Text("…")` fijos a `res/values/strings.xml` (ES por defecto) + `res/values-en/strings.xml`, `stringResource` en las pantallas (`ui/courses`, `downloads`, `login`, `navigation`, `video`); tema claro/oscuro con `darkColorScheme` + `isSystemInDarkTheme`. Riesgo: mecánico. - cerrado 2026-12-13: UC1b — Android en ES (por defecto) y EN con `stringResource`, tema claro/oscuro según el sistema; `assembleDebug` en verde, commit 8cc8373; capturas `[manual]` (UM5).
      Aceptación: build verde, sin textos fijos visibles (`grep 'Text("'` vacío salvo no traducibles), capturas ES/EN × día/noche → `[manual]` (UM5).
      QA: juvinqa APROBADO
- [x] UC2: Android configurable — base URLs por `BuildConfig` (reemplaza las constantes de `di/NetworkModule.kt:20-23`; debug = `http://10.0.2.2:<puerto>`, release = HTTPS por propiedad de Gradle, sin cleartext en release) y marca (nombre, color primario, ícono) por `resValue`/propiedades de Gradle leídas de `BRAND_*`. Sin productFlavors. Riesgo: mecánico. - cerrado 2026-12-13: UC2: URLs del APK por BuildConfig (release solo HTTPS, sin cleartext) y marca (nombre, color, ícono) por propiedades de Gradle BRAND_*; debug, test y release compilan, sin prueba en dispositivo (`[manual]`, UM5).
      QA: juvinqa APROBADO
- [x] UC9a: contrato de sync Android ↔ servidor — el servidor (`services/sync-service/src/controllers/sync.controller.ts`) es el canónico: Android (`data/remote/api/SyncApi.kt`, `worker/SyncWorker.kt`) pasa a camelCase con `deviceId`, `occurredAt` e `isCompleted`/`progressSeconds`/`score` según el tipo, lee `errors` en vez de `failed` y marca sincronizado solo lo `applied`/`skipped` (hoy marca todo). Grabar fixtures JSON de request/response en `services/sync-service/src/__tests__/contract/` y un test que las valide; UC9 las reusa. Riesgo: novedoso — contrato compartido. - cerrado 2026-12-13: UC9a hecho (`uc9a-contrato-sync`): Android adopta el contrato de sync-service con fixtures y tests en ambos lados; corregido el % del curso que el sync calculaba sobre un solo ítem; sin probar en teléfono (UM3).
      Aceptación: test de contrato verde; build Android verde; sincronizar desde emulador/teléfono → `[manual]` (UM3).
      QA: juvinqa APROBADO
- [x] UC4a: auditoría admin — migración `012-admin-audit.sql` (tabla `admin_audit_log`: actor, acción, objetivo, antes/después, IP, fecha), escritura desde `auth-service/src/controllers/admin.controller.ts` (alta, cambio de rol, activar/desactivar) en la misma transacción, `GET /admin/audit` paginado solo admin, y vista en `/admin` (ES/EN, tema, reduce-motion). Riesgo: seguridad. - cerrado 2026-12-13: UC4a auditoría admin (migración 012, escritura transaccional, `GET /auth/admin/audit` y pestaña en `/admin` ES/EN); falta aplicar 012 a la BD de trabajo (`bae62d8`).
      Aceptación: Vitest (cada acción deja fila; no admin → 403), smoke de la vista. Aplicar 012 a la BD de trabajo queda documentado en `docs/06-despliegue.md`.
      QA: juvinqa APROBADO
- [x] UC5: PWA `/offline` precacheada y `cd.yml` sin `.env` muerto — (a) `navigateFallback: '/offline'` ya existe (`web/next.config.mjs:11`) y la página también, pero el SW no precachea `/offline` (hallazgo del ESTADO): agregarla al precache (`fallbacks.document` de `@ducanh2912/next-pwa` o `additionalManifestEntries`); (b) quitar el paso `Write .env.staging` (`.github/workflows/cd.yml:92-106`, se escribe en el runner y nunca llega al VPS; staging lee el `.env` del servidor) y anotarlo en `docs/06-despliegue.md`. Riesgo: mecánico. - cerrado 2026-12-13: UC5: `/offline` precacheada y servida solo sin red (`fallbacks.document` en lugar de `navigateFallback`), sin caché de `/api/`, y `cd.yml` sin el paso `Write .env.staging` (anotado en `docs/06-despliegue.md`); cambio `uc5-pwa-offline-cd`. Riesgo: mecánico.
      Aceptación: build de `web` y `sw.js` generado contiene `/offline`; navegar sin red (DevTools offline) muestra `/offline` en ES/EN; `actionlint` limpio, sin disparar el workflow.
      QA: juvinqa APROBADO
      `npm run build` → ok; `sw.js` contiene `{url:"/offline",revision:…}`
      `npx tsc --noEmit` → rc=0
      `actionlint .github/workflows/cd.yml` (docker `rhysd/actionlint`) → rc=0
      Navegador con el servidor apagado: `/login`, `/dashboard`, `/admin`, `/courses/abc`, `/` → «Sin conexión» / «Offline»

## Lote 1 — consolidación (de 8 a 4 servicios: auth, lms, credentials, media)

- [x] UC6: ADR de consolidación (una página) — `adr/ADR-001-consolidacion-servicios.md` con la plantilla `D:\JuvinFactory\adr\PLANTILLA.md`: qué se fusiona en lms (notification, helpdesk, sync) y qué sale (ai-service, MongoDB); puertos 4003/4004/4005 conservados mapeándolos al contenedor de lms; dónde corre el worker BullMQ de notification; cambios en `ci.yml` (jobs por servicio), matriz de `cd.yml`, `depends_on` de `docker-compose.yml` y `docker-compose.staging.yml`, `run.bat`/`CERO`; memoria e imágenes antes/después (medida con `docker stats`); reversa = tag git `pre-consolidacion` + `scripts/backup.sh`. Riesgo: novedoso — arquitectura. Solo docs. - cerrado 2026-12-13: UC6: `adr/ADR-001-consolidacion-servicios.md` fija la consolidación a auth, lms, credentials y media (puertos, worker, CI/CD, compose, memoria antes medida y después estimada, reversa); solo docs, cambio `uc6-adr-consolidacion` archivado.
      QA: juvinqa APROBADO
- [x] UC7: notification como módulo de lms — rutas `/notifications/*` (incluida `/trigger` con `requireInternalToken`), push FCM, plantillas y worker BullMQ dentro de lms-service; compose publica 4003 hacia lms; `NOTIFICATION_SERVICE_URL` de auth/helpdesk apunta a lms; se retira el servicio y su job de CI/matriz de CD. Tests de contrato (status + forma de respuesta) grabados antes y corridos después. Riesgo: novedoso. - cerrado 2026-12-13: UC7 hecho (`uc7-notification-en-lms`): notification es módulo de lms-service (rutas, FCM, plantillas, worker), 4003 → lms, servicio fuera de CI/CD y scripts; contrato verificado, E2E 21/21 en pila aislada; push FCM real sin probar.
      QA: juvinqa APROBADO
- [x] UC8: helpdesk como módulo de lms — igual que UC7 para `/tickets*` y su puerto 4004 (`HELPDESK_SERVICE_URL` de la web y `proxy.ts` siguen funcionando). Riesgo: novedoso. - cerrado 2026-12-13: helpdesk es módulo de lms-service (`/api/tickets*`, 4004 → lms, aviso encolado en proceso), contrato HTTP sin cambios, corregido el 500 previo al cambiar el estado de un ticket; 91/91 Vitest y E2E 22/22 en pila aislada (soporte ES/EN, claro/oscuro, reduce-motion). Ver `uc8-helpdesk-en-lms`.
      QA: juvinqa APROBADO
- [x] UC3: correos reales — matrícula (lms, ya con notification dentro: llamada en proceso) y certificado emitido (credentials: `POST /notifications/trigger` con `INTERNAL_SERVICE_TOKEN`, timeout corto y sin bloquear la emisión si falla); SMTP por variables (comentadas en `.env.example`), plantillas ES/EN según `locale` del usuario. Riesgo: mecánico. - cerrado 2026-12-13: UC3 (`uc3-correos-reales`): correo de matrícula (en proceso, solo si es nueva) y de certificado (credentials → `/notifications/trigger`, timeout 3 s, sin bloquear), ES/EN según `users.language`; SMTP real `[manual]` (UM6)
      Aceptación: Vitest con transporte de prueba; correo real con SMTP del dueño → `[manual]` (UM6).
      QA: juvinqa APROBADO
- [x] UC9: sync como módulo de lms [requiere concilio] — `/sync/batch` y `/sync/status` dentro de lms, compose publica 4005 hacia lms; los fixtures de contrato de UC9a pasan idénticos antes y después. Riesgo: novedoso — rompe Android si falla. - cerrado 2026-12-13: sync es módulo de lms (4005 → lms), fixtures de UC9a sin cambios; APK por probar `[manual]` (UM3) y huérfanos por quitar antes del despliegue local (commit 232dcc1)
      Aceptación: tests de contrato idénticos; APK de UC9a sincroniza contra la pila nueva → `[manual]` (UM3).
      QA: juvinqa APROBADO
- [x] UC10: ai-service fuera — export previo del volumen `ux_mongo_data` (contenedor temporal `mongo:7` con `mongodump` a `backups/`, sin tocar `ux_postgres_data`); quitar `ai-service`, `mongodb`, `mongo-express` y el volumen de Mongo de `docker-compose.yml` y `docker-compose.staging.yml`, perfil `ia`, secretos `MONGO_*` de `cd.yml`, las llamadas IA de `web/src/app/api/dashboard/[userId]/route.ts` y `web/src/app/api/recommendations/[userId]/route.ts` y la parte IA de `web/src/components/dashboard/IntelligentDashboard.tsx` (el dashboard sigue con los datos de lms). `services/ai-service/` se borra del árbol (queda en git y en el tag). Riesgo: novedoso. - cerrado 2026-12-13: UC10: ai-service, MongoDB y mongo-express fuera (export en `backups/` con restauración probada, volumen intacto); dashboard solo con lms, sin recomendaciones; config sin Mongo, tsc y E2E 22/22 en verde. Riesgo: novedoso.
      Aceptación: `docker compose config` sin Mongo, dashboard ES/EN sano, E2E verde.
      QA: juvinqa APROBADO
- [x] UC4b: revocación inmediata del access JWT [requiere concilio] — columna `users.token_version` (migración 013), claim `tv` en el access token, verificación en los middleware de auth, lms, credentials y media con caché corta (≤ 30 s) y fail-closed si la BD no responde; desactivar un usuario o cambiar su rol incrementa la versión y escribe auditoría (UC4a). La web cierra la sesión NextAuth ante 401 del backend. Riesgo: seguridad. - cerrado 2026-12-13: UC4b — `users.token_version` (013, auth la crea al arrancar) y claim `tv` verificados en auth, lms, credentials y media (caché 10 s, 503 sin BD); la web cierra la sesión revocada (`uc4b-revocacion-jwt`).
      Aceptación: test por servicio: usuario desactivado → 401 en el siguiente request (dentro de la ventana de caché); E2E: admin desactiva a un usuario con sesión web abierta → la sesión cae.
      QA: juvinqa APROBADO
      Vitest: auth 85, lms 119, credentials 32 (+2 skip), media 19, todos en verde; `tsc --noEmit` limpio en los 4 servicios, web y e2e
      `npx playwright test` (pila aislada uxcero): 23 passed, incluido `revocacion-sesion.spec.ts`
      `/code-review high`: sin correcciones de código; security-review: sin hallazgos

## Lote CP — carreras piloto (2026-12-25)

Plan aprobado por concilio de 5 (APROBADO CON CAMBIOS, ya aplicados): `openspec/changes/carreras-piloto/concilio.md`.
Diseño y mallas: `openspec/changes/carreras-piloto/design.md`; tareas: `tasks.md` del mismo cambio. Cada ítem abre su
cambio OpenSpec con `VEREDICTO: APROBADO (pre-aprobado: openspec/changes/carreras-piloto/concilio.md)`. Ningún ítem
toca `D:\MV\cursoapp`. Migración nueva: `014`. Puerta de salida: `/code-review high`.
Hecho aparte el 2026-12-27 (`malla-clases-piloto`): `infra/seeds/plan-piloto.json` con las 3 carreras, 111 cursos y sus 10 clases,
y la clase 1 de Matemática Básica en `infra/seeds/clases/`. Donde ese cambio y `carreras-piloto` difieren, manda `malla-clases-piloto`.

- [x] CP1: modelo académico — migración 014 (`programs`, `program_courses`, `content_items.body_markdown`, `courses.source`), `GET /api/programs` y `GET /api/programs/:slug` con estados `available|in_review|coming_soon` (`id` solo en `available`), `body_markdown` en `GET /courses/:id`. Tareas 1.1–1.4. Riesgo: novedoso. - cerrado 2026-12-27: CP1 modelo académico — migración 014 (programs, program_courses con RESTRICT, body_markdown, source), GET /api/programs[/:slug] con estados e id solo en available, body_markdown en GET /courses/:id; /code-review high: 1 corregido, 2 previos descartados.
      Aceptación: Vitest de lms en verde con los casos de 1.4; 014 aplicada en la pila aislada.
      QA: juvinqa APROBADO
      npx vitest run (lms) → 18 files, 128 tests passed
      npx tsc --noEmit (lms, web) → OK
      014 en pila aislada uxcp1 → esquema+002–014 sin error; re-aplicación idempotente; DELETE de curso enlazado → violación de FK
- [x] CP2: importador cursoapp → LMS — `npm run import:cursoapp` (design §3–§4): preflight `aiConfigured`, cursoapp LOCAL con cuenta dedicada, pausa 3,5 s + `Retry-After`, zod, transacción única, `--replace`, `--remove`, invalidación de caché, 16 semanas. Los pilares son las `classes` de `infra/seeds/plan-piloto.json`, no los que inventa cursoapp; las llamadas y la detección de respaldo ya están en `scripts/generar-clase-cursoapp.mjs`, y una clase ya revisada en `infra/seeds/clases/<curso>/` se importa de ahí, sin regenerarla. Tareas 2.1–2.4. Riesgo: novedoso. - cerrado 2026-12-28: CP2 importador cursoapp→LMS (16 semanas, transacción única, --replace/--remove con guardas de progreso, caché) y figuras SVG servidas por media-service con CSP; archivo `2026-12-28-cp2-importador-cursoapp`; pasó el tope por deriva: US$5,75
      Aceptación: Vitest con cursoapp simulado (casos de 2.4); sin cursoapp local o sin `CURSOAPP_*` → fila en `PENDIENTES-USUARIO.md`, no se reintenta.
      Figuras (cambio `clase-1-amena`): una clase revisada puede citar `![alt](figuras/clase-NN-*.svg)`. El importador copia esas figuras a una URL servida, reescribe las rutas en `body_markdown` y lo prueba (no queda ninguna ruta `figuras/`); los SVG se sirven como imagen, con `Content-Type: image/svg+xml` y CSP restrictiva (`default-src 'none'; style-src 'unsafe-inline'`). Las clases nuevas siguen la guía de estilo de ese cambio.
      QA: juvinqa APROBADO
      lms-service: npx vitest run → 142 passed; tsc OK
      media-service: npx vitest run → 29 passed; tsc OK
      node --test infra/seeds/seeds.test.mjs → 9 pass, 0 fail
      bordes: sin IA, sin --replace, error a mitad (ROLLBACK), 429 Retry-After, --remove, figura inválida o no citada
- [x] CP3: web carreras — `/programs` y `/programs/[slug]` + proxy, visor con `react-markdown` (ADR de una línea). Tareas 3.1–3.3. Riesgo: novedoso. - cerrado 2026-12-28: CP3 web carreras — `/programs` y `/programs/[slug]` + proxies, malla por ciclo con 3 estados (solo `available` enlaza), visor de `body_markdown` con react-markdown sin HTML crudo (ADR-002), ES/EN, tema, reduce-motion; cambio `cp3-web-carreras` archivado; tareas 3.1–3.3. Pasó el tope por deriva: US$5,19.
      Aceptación: `npx tsc --noEmit` en web; E2E malla ES/EN × claro/oscuro con los tres estados; reduce-motion.
      QA: juvinqa APROBADO
      web `npx tsc --noEmit` → rc 0; e2e `npx tsc --noEmit -p .` → rc 0
      uxcero `playwright test carreras.spec.ts i18n-tema.spec.ts` → 11 passed (malla ES/EN×claro/oscuro, 404, visor, reduce-motion, barra sin desborde a 640/768/1024)
      regresión previa a los ajustes: flujo-critico + i18n-dict + i18n-tema + smoke-rutas → 12 passed
- [x] CP4: datos del piloto — `seed:programs` idempotente que carga `infra/seeds/plan-piloto.json` (ya creado y validado); 3 carreras con sus 111 cursos en borrador; publicar las 3 carreras en la pila aislada. Tarea 4.1. Riesgo: novedoso. - cerrado 2026-12-28: CP4 seed:programs — `npm run seed:programs [-- --publish]` carga plan-piloto.json en una transacción idempotente por slug (3 carreras, 111 cursos en borrador, 171 filas de malla), probado en uxcero ×2 y con --publish. Tarea 4.1. Riesgo: novedoso.
      Aceptación: seed corrido dos veces sin duplicar; malla completa visible en la pila aislada.
      Nota: generar cursos (2.5, 4.2) y tocar la BD de trabajo (4.3) son `[manual]` (UCP1–UCP2): requieren cursoapp local con Gemini y la revisión del usuario.
      QA: juvinqa APROBADO
      vitest lms-service: 20 archivos, 150 tests en verde (8 de seed-programs); tsc --noEmit limpio
      uxcero antes 0/5/0 → seed ×2: 3 carreras/116 cursos (5 previos+111)/171 filas, 0 nuevos en la 2.ª
      --publish: 3 carreras publicadas, 0 cursos publicados; API 10 ciclos × 57 cursos, coming_soon, sin ids
      bordes: plan inválido no escribe; curso existente intacto; argumento desconocido rc=1; rollback por CHECK en Postgres real

## Matemática Básica — curso completo (2026-12-30)

Las 10 clases de Matemática Básica (la 1 ya aprobada) y las piezas de 16 semanas que faltan. Cada ítem es autocontenido: su línea y lo indentado debajo son todo lo que recibe el agente.

- [x] MB-CL02: Matemática Básica, clase 2: Potencias, radicales y logaritmos. Riesgo: mecánico. - cerrado 2026-12-30: MB-CL02 clase 2 (Potencias, radicales y logaritmos) con 4 figuras, in_review, seeds 10/10, sin publicar (cambio mb-cl02-potencias)
      Escribir `infra/seeds/clases/matematica-basica/clase-02.json` con el mismo esquema que clase-01.json (course, course_title, class 2, title, status `in_review`, source `claude`, review, intro, 4 acápites en sections, quiz, 20 conclusions). Figuras SVG en `figuras/` con el nombre `clase-02-<tema>.svg`, cumpliendo `svgProblems` de seeds.test.mjs.
      Derivar `clase-02.md` con `node scripts/generar-clase-cursoapp.mjs --course matematica-basica --class 2 --render`. Cerrar con el texto de cierre en la misma línea.
      Guía de estilo y estructura: `openspec/changes/archive/2026-12-28-clase-1-amena/design.md` y `infra/seeds/clases/matematica-basica/clase-01.json` (modelo aprobado por el dueño el 2026-12-30).
      Reglas: Riesgo mecánico (concilio de 2 en el commit); no publicar en la BD de trabajo; no llamar a cursoapp; no tocar `D:\MV\cursoapp`; no tocar `.env`; verificar con `node --test infra/seeds/seeds.test.mjs` en verde.
      QA: juvinqa APROBADO
- [x] MB-CL03: Matemática Básica, clase 3: Expresiones algebraicas y factorización. Riesgo: mecánico. - cerrado 2026-12-30: MB-CL03 clase 3 Expresiones algebraicas y factorización escrita (JSON, .md y 4 figuras), `in_review`, sin publicar; cambio `mb-cl03-factorizacion` archivado.
      Escribir `infra/seeds/clases/matematica-basica/clase-03.json` con el mismo esquema que clase-01.json (course, course_title, class 3, title, status `in_review`, source `claude`, review, intro, 4 acápites en sections, quiz, 20 conclusions). Figuras SVG en `figuras/` con el nombre `clase-03-<tema>.svg`, cumpliendo `svgProblems` de seeds.test.mjs.
      Derivar `clase-03.md` con `node scripts/generar-clase-cursoapp.mjs --course matematica-basica --class 3 --render`. Cerrar con el texto de cierre en la misma línea.
      Guía de estilo y estructura: `openspec/changes/archive/2026-12-28-clase-1-amena/design.md` y `infra/seeds/clases/matematica-basica/clase-01.json` (modelo aprobado por el dueño el 2026-12-30).
      Reglas: Riesgo mecánico (concilio de 2 en el commit); no publicar en la BD de trabajo; no llamar a cursoapp; no tocar `D:\MV\cursoapp`; no tocar `.env`; verificar con `node --test infra/seeds/seeds.test.mjs` en verde.
      QA: juvinqa APROBADO
- [x] MB-CL04: Matemática Básica, clase 4: Ecuaciones lineales y cuadráticas. Riesgo: mecánico. - cerrado 2026-12-30: clase 4 escrita en `in_review` (mb-cl04-ecuaciones): 4 acápites, 4 figuras SVG y `.md` derivado; seeds.test.mjs 10/10, `/code-review low` sin hallazgos, sin publicar en la BD.
      Escribir `infra/seeds/clases/matematica-basica/clase-04.json` con el mismo esquema que clase-01.json (course, course_title, class 4, title, status `in_review`, source `claude`, review, intro, 4 acápites en sections, quiz, 20 conclusions). Figuras SVG en `figuras/` con el nombre `clase-04-<tema>.svg`, cumpliendo `svgProblems` de seeds.test.mjs.
      Derivar `clase-04.md` con `node scripts/generar-clase-cursoapp.mjs --course matematica-basica --class 4 --render`. Cerrar con el texto de cierre en la misma línea.
      Guía de estilo y estructura: `openspec/changes/archive/2026-12-28-clase-1-amena/design.md` y `infra/seeds/clases/matematica-basica/clase-01.json` (modelo aprobado por el dueño el 2026-12-30).
      Reglas: Riesgo mecánico (concilio de 2 en el commit); no publicar en la BD de trabajo; no llamar a cursoapp; no tocar `D:\MV\cursoapp`; no tocar `.env`; verificar con `node --test infra/seeds/seeds.test.mjs` en verde.
      QA: juvinqa APROBADO
- [x] MB-CL05: Matemática Básica, clase 5: Inecuaciones y valor absoluto. Riesgo: mecánico. - cerrado 2026-12-30: clase 5 de Matemática Básica (Inecuaciones y valor absoluto) en `in_review` con `.md` y 4 figuras; cambio `mb-cl05-inecuaciones` archivado, tests 10/10, sin publicar en la BD.
      Escribir `infra/seeds/clases/matematica-basica/clase-05.json` con el mismo esquema que clase-01.json (course, course_title, class 5, title, status `in_review`, source `claude`, review, intro, 4 acápites en sections, quiz, 20 conclusions). Figuras SVG en `figuras/` con el nombre `clase-05-<tema>.svg`, cumpliendo `svgProblems` de seeds.test.mjs.
      Derivar `clase-05.md` con `node scripts/generar-clase-cursoapp.mjs --course matematica-basica --class 5 --render`. Cerrar con el texto de cierre en la misma línea.
      Guía de estilo y estructura: `openspec/changes/archive/2026-12-28-clase-1-amena/design.md` y `infra/seeds/clases/matematica-basica/clase-01.json` (modelo aprobado por el dueño el 2026-12-30).
      Reglas: Riesgo mecánico (concilio de 2 en el commit); no publicar en la BD de trabajo; no llamar a cursoapp; no tocar `D:\MV\cursoapp`; no tocar `.env`; verificar con `node --test infra/seeds/seeds.test.mjs` en verde.
      QA: juvinqa APROBADO
- [x] MB-CL06: Matemática Básica, clase 6: Sistemas de ecuaciones lineales. Riesgo: mecánico. - cerrado 2026-12-30: MB-CL06 clase 6 «Sistemas de ecuaciones lineales» escrita (json, md y 4 figuras, in_review), sin publicar; tests 10/10 (cambio mb-cl06-sistemas).
      Escribir `infra/seeds/clases/matematica-basica/clase-06.json` con el mismo esquema que clase-01.json (course, course_title, class 6, title, status `in_review`, source `claude`, review, intro, 4 acápites en sections, quiz, 20 conclusions). Figuras SVG en `figuras/` con el nombre `clase-06-<tema>.svg`, cumpliendo `svgProblems` de seeds.test.mjs.
      Derivar `clase-06.md` con `node scripts/generar-clase-cursoapp.mjs --course matematica-basica --class 6 --render`. Cerrar con el texto de cierre en la misma línea.
      Guía de estilo y estructura: `openspec/changes/archive/2026-12-28-clase-1-amena/design.md` y `infra/seeds/clases/matematica-basica/clase-01.json` (modelo aprobado por el dueño el 2026-12-30).
      Reglas: Riesgo mecánico (concilio de 2 en el commit); no publicar en la BD de trabajo; no llamar a cursoapp; no tocar `D:\MV\cursoapp`; no tocar `.env`; verificar con `node --test infra/seeds/seeds.test.mjs` en verde.
      QA: juvinqa APROBADO
- [x] MB-CL07: Matemática Básica, clase 7: Funciones: dominio, rango y gráfica. Riesgo: mecánico. - cerrado 2026-12-30: MB-CL07 clase 7 Funciones: dominio, rango y gráfica escrita (4 acápites, 4 figuras, `.md` derivado), `in_review`, sin publicar; `seeds.test.mjs` 10/10, `/code-review low` sin hallazgos; cambio `mb-cl07-funciones` archivado.
      Escribir `infra/seeds/clases/matematica-basica/clase-07.json` con el mismo esquema que clase-01.json (course, course_title, class 7, title, status `in_review`, source `claude`, review, intro, 4 acápites en sections, quiz, 20 conclusions). Figuras SVG en `figuras/` con el nombre `clase-07-<tema>.svg`, cumpliendo `svgProblems` de seeds.test.mjs.
      Derivar `clase-07.md` con `node scripts/generar-clase-cursoapp.mjs --course matematica-basica --class 7 --render`. Cerrar con el texto de cierre en la misma línea.
      Guía de estilo y estructura: `openspec/changes/archive/2026-12-28-clase-1-amena/design.md` y `infra/seeds/clases/matematica-basica/clase-01.json` (modelo aprobado por el dueño el 2026-12-30).
      Reglas: Riesgo mecánico (concilio de 2 en el commit); no publicar en la BD de trabajo; no llamar a cursoapp; no tocar `D:\MV\cursoapp`; no tocar `.env`; verificar con `node --test infra/seeds/seeds.test.mjs` en verde.
      QA: juvinqa APROBADO
- [x] MB-CL08: Matemática Básica, clase 8: Funciones lineales, cuadráticas y polinómicas. Riesgo: mecánico. - cerrado 2026-12-30: MB-CL08 clase 8 (lineales, cuadráticas y polinómicas) escrita en `in_review` con 4 figuras; `seeds.test.mjs` 10/10; `/code-review low` 1 nit corregido; commit 5b83cce, sin publicar en la BD.
      Escribir `infra/seeds/clases/matematica-basica/clase-08.json` con el mismo esquema que clase-01.json (course, course_title, class 8, title, status `in_review`, source `claude`, review, intro, 4 acápites en sections, quiz, 20 conclusions). Figuras SVG en `figuras/` con el nombre `clase-08-<tema>.svg`, cumpliendo `svgProblems` de seeds.test.mjs.
      Derivar `clase-08.md` con `node scripts/generar-clase-cursoapp.mjs --course matematica-basica --class 8 --render`. Cerrar con el texto de cierre en la misma línea.
      Guía de estilo y estructura: `openspec/changes/archive/2026-12-28-clase-1-amena/design.md` y `infra/seeds/clases/matematica-basica/clase-01.json` (modelo aprobado por el dueño el 2026-12-30).
      Reglas: Riesgo mecánico (concilio de 2 en el commit); no publicar en la BD de trabajo; no llamar a cursoapp; no tocar `D:\MV\cursoapp`; no tocar `.env`; verificar con `node --test infra/seeds/seeds.test.mjs` en verde.
      QA: juvinqa APROBADO
- [x] MB-CL09: Matemática Básica, clase 9: Funciones exponenciales y logarítmicas. Riesgo: mecánico. - cerrado 2026-12-30: MB-CL09 escrita (`clase-09.json`, `.md` y 4 figuras) en `in_review`, commit 80dba1b; `/code-review low` sin hallazgos y `seeds.test.mjs` 10/10; cambio `mb-cl09-exponenciales` archivado.
      Escribir `infra/seeds/clases/matematica-basica/clase-09.json` con el mismo esquema que clase-01.json (course, course_title, class 9, title, status `in_review`, source `claude`, review, intro, 4 acápites en sections, quiz, 20 conclusions). Figuras SVG en `figuras/` con el nombre `clase-09-<tema>.svg`, cumpliendo `svgProblems` de seeds.test.mjs.
      Derivar `clase-09.md` con `node scripts/generar-clase-cursoapp.mjs --course matematica-basica --class 9 --render`. Cerrar con el texto de cierre en la misma línea.
      Guía de estilo y estructura: `openspec/changes/archive/2026-12-28-clase-1-amena/design.md` y `infra/seeds/clases/matematica-basica/clase-01.json` (modelo aprobado por el dueño el 2026-12-30).
      Reglas: Riesgo mecánico (concilio de 2 en el commit); no publicar en la BD de trabajo; no llamar a cursoapp; no tocar `D:\MV\cursoapp`; no tocar `.env`; verificar con `node --test infra/seeds/seeds.test.mjs` en verde.
      QA: juvinqa APROBADO
- [x] MB-CL10: Matemática Básica, clase 10: Trigonometría: razones, identidades y aplicaciones. Riesgo: mecánico. - cerrado 2026-12-30: MB-CL10 clase 10 de Trigonometría escrita con 4 figuras, `in_review` (`mb-cl10-trigonometria`); seeds.test 10/10, sin publicar en la BD.
      Escribir `infra/seeds/clases/matematica-basica/clase-10.json` con el mismo esquema que clase-01.json (course, course_title, class 10, title, status `in_review`, source `claude`, review, intro, 4 acápites en sections, quiz, 20 conclusions). Figuras SVG en `figuras/` con el nombre `clase-10-<tema>.svg`, cumpliendo `svgProblems` de seeds.test.mjs.
      Derivar `clase-10.md` con `node scripts/generar-clase-cursoapp.mjs --course matematica-basica --class 10 --render`. Cerrar con el texto de cierre en la misma línea.
      Guía de estilo y estructura: `openspec/changes/archive/2026-12-28-clase-1-amena/design.md` y `infra/seeds/clases/matematica-basica/clase-01.json` (modelo aprobado por el dueño el 2026-12-30).
      Reglas: Riesgo mecánico (concilio de 2 en el commit); no publicar en la BD de trabajo; no llamar a cursoapp; no tocar `D:\MV\cursoapp`; no tocar `.env`; verificar con `node --test infra/seeds/seeds.test.mjs` en verde.
      QA: juvinqa APROBADO
- [x] MB-SIL: sílabo del curso (semana 1). Riesgo: mecánico. - cerrado 2026-12-30: MB-SIL sílabo de Matemática Básica en `in_review` (`silabo.json` y `.md`) y formato de piezas no-clase en `infra/seeds/piezas.mjs`, seeds 13/13, `/code-review low` sin hallazgos, sin publicar (cambio mb-sil-silabo)
      Sílabo de Matemática Básica: competencias, sesiones, evaluación y bibliografía, en el formato que este ítem fija; es el primer ítem no-clase, así que define el esquema que usan MB-PAR, MB-PRO1–3 y MB-FIN. Guardar en `infra/seeds/clases/matematica-basica/` con nombre propio; si MB-SIL todavía no existe, este ítem se bloquea con `⏸ bloqueado` y no inventa formato.
      Reglas: Riesgo mecánico (concilio de 2 en el commit); no publicar en la BD de trabajo; no llamar a cursoapp; no tocar `D:\MV\cursoapp`; no tocar `.env`; verificar con `node --test infra/seeds/seeds.test.mjs` en verde.
      QA: juvinqa APROBADO
- [x] MB-PAR: examen parcial (semana 8). Riesgo: mecánico. - cerrado 2026-12-30: MB-PAR: examen parcial de Matemática Básica (20 preguntas, clases 1–6, con clave) en `in_review`; cambio `mb-par-parcial` archivado.
      Examen parcial de Matemática Básica (clases 1–6), con su clave, en el formato fijado por MB-SIL. Guardar en `infra/seeds/clases/matematica-basica/` con nombre propio; si MB-SIL todavía no existe, este ítem se bloquea con `⏸ bloqueado` y no inventa formato.
      Reglas: Riesgo mecánico (concilio de 2 en el commit); no publicar en la BD de trabajo; no llamar a cursoapp; no tocar `D:\MV\cursoapp`; no tocar `.env`; verificar con `node --test infra/seeds/seeds.test.mjs` en verde.
      QA: juvinqa APROBADO
- [x] MB-PRO1: proyecto, semana 13. Riesgo: mecánico. - cerrado 2026-12-30: proyecto semana 13 (`proyecto-13.json` y `.md`, `in_review`): puesto de jugos, planteamiento y modelo de costos y ganancia; cambio `mb-pro1-planteamiento` archivado, `seeds.test.mjs` 13/13.
      Proyecto de Matemática Básica, semana 13: planteamiento y primera entrega (clases 7–10), en el formato fijado por MB-SIL. Guardar en `infra/seeds/clases/matematica-basica/` con nombre propio; si MB-SIL todavía no existe, este ítem se bloquea con `⏸ bloqueado` y no inventa formato.
      Reglas: Riesgo mecánico (concilio de 2 en el commit); no publicar en la BD de trabajo; no llamar a cursoapp; no tocar `D:\MV\cursoapp`; no tocar `.env`; verificar con `node --test infra/seeds/seeds.test.mjs` en verde.
      QA: juvinqa APROBADO
- [x] MB-PRO2: proyecto, semana 14. Riesgo: mecánico. - cerrado 2026-12-30: MB-PRO2 — proyecto, semana 14 (desarrollo y avance) en `in_review`; `seeds.test.mjs` 13/13, `/code-review low` sin hallazgos; cambio archivado `2026-12-30-mb-pro2-avance`.
      Proyecto de Matemática Básica, semana 14: desarrollo y avance, en el formato fijado por MB-SIL. Guardar en `infra/seeds/clases/matematica-basica/` con nombre propio; si MB-SIL todavía no existe, este ítem se bloquea con `⏸ bloqueado` y no inventa formato.
      Reglas: Riesgo mecánico (concilio de 2 en el commit); no publicar en la BD de trabajo; no llamar a cursoapp; no tocar `D:\MV\cursoapp`; no tocar `.env`; verificar con `node --test infra/seeds/seeds.test.mjs` en verde.
      QA: juvinqa APROBADO
- [x] MB-PRO3: proyecto, semana 15. Riesgo: mecánico. - cerrado 2026-12-30: MB-PRO3 proyecto semana 15 (entrega final y rúbrica sobre 20) en `in_review`, archivo `mb-pro3-entrega-final`; `/code-review low` sin hallazgos, seeds 13/13.
      Proyecto de Matemática Básica, semana 15: entrega final y rúbrica, en el formato fijado por MB-SIL. Guardar en `infra/seeds/clases/matematica-basica/` con nombre propio; si MB-SIL todavía no existe, este ítem se bloquea con `⏸ bloqueado` y no inventa formato.
      Reglas: Riesgo mecánico (concilio de 2 en el commit); no publicar en la BD de trabajo; no llamar a cursoapp; no tocar `D:\MV\cursoapp`; no tocar `.env`; verificar con `node --test infra/seeds/seeds.test.mjs` en verde.
      QA: juvinqa APROBADO
- [x] MB-FIN: evaluación final (semana 16). Riesgo: mecánico. - cerrado 2026-12-31: MB-FIN: evaluación final de Matemática Básica (20 preguntas, clases 1–10, con clave) en `in_review`; re-QA APROBADO CON NOTAS en sesión interactiva; cambio `mb-fin-evaluacion-final` archivado.
      Evaluación final de Matemática Básica, con su clave, en el formato fijado por MB-SIL. Guardar en `infra/seeds/clases/matematica-basica/` con nombre propio; si MB-SIL todavía no existe, este ítem se bloquea con `⏸ bloqueado` y no inventa formato.
      Reglas: Riesgo mecánico (concilio de 2 en el commit); no publicar en la BD de trabajo; no llamar a cursoapp; no tocar `D:\MV\cursoapp`; no tocar `.env`; verificar con `node --test infra/seeds/seeds.test.mjs` en verde.

## `[manual]`

- [ ] M2 [manual]: actualizar la copia `universityx` de la PC del cuarto (`git pull`) tras el push del driver; si GitHub no responde allá, desde esta PC.
      ⏸ bloqueado 2026-12-13 #c3d260: [humano] correr `git pull` en la copia universityx de DESKTOP-S1F6S95 después de que el driver haga el push (hoy main está 29 commits por delante de origin)
- [ ] UM3 [manual]: teléfono físico o emulador: push FCM y sync tras UC9a y otra vez tras UC9.
      ⏸ bloqueado 2026-12-13 #ba8c7d: [humano] conectar un teléfono o crear un emulador y poner android/app/google-services.json (proyecto Firebase) para probar a mano el push FCM y la sincronización
- [ ] UM5 [manual]: capturas Android ES/EN × día/noche tras UC1b/UC2.
      ⏸ bloqueado 2026-12-13 #1a9d9e: [humano] conectar un teléfono o crear un emulador Android y capturar la app en ES/EN × claro/oscuro
- [ ] UM6 [manual]: SMTP real en el `.env` del dueño y un correo de matrícula y de certificado recibidos tras UC3.
      ⏸ bloqueado 2026-12-13 #64309a: [humano] cargar el SMTP real en el `.env` y confirmar la recepción de un correo de matrícula y otro de certificado
- [ ] UM1 [manual]: primer cliente (academia): contrato, dominio y datos de marca; sin él no se encolan los lotes 2–3.
      ⏸ bloqueado 2026-12-13 #7995a4: [humano] conseguir del primer cliente (academia) el contrato, el dominio y los datos de marca, y anotarlos en UM1

- [ ] UCP1 [manual]: clase 1 de Matemática Básica aprobada por el dueño el 2026-12-30 (`infra/seeds/clases/matematica-basica/clase-01.md`); decisión del dueño 2026-12-31: en vez de facturar Gemini se usa su crédito de API de Anthropic, cuando cursoapp tenga el proveedor Claude (parte 1 del pedido `docs/pedidos/cursoapp-claude-clave-propia-shorts.md`, en curso en cursoapp); el dueño carga la clave de Anthropic en el `.env` de cursoapp (nunca en el chat ni en el repo); después, levantar cursoapp local con esa clave, crear la cuenta de servicio y cargar `CURSOAPP_*` en el `.env`; importar Matemática Básica en la pila aislada y revisar el curso. Si aprueba, importar el C5-1 de cada carrera.
      ⏸ bloqueado 2026-12-28 #3b6fe6: [humano] aprobar clase-01 de Matemática Básica, activar facturación Gemini y cargar GEMINI_API_KEY y CURSOAPP_* en el .env
- [ ] UCP2 [manual]: tras UCP1 aprobado — backup, aplicar 014 y `seed:programs` en la BD de trabajo, importar los 4 cursos (quedan `in_review`) y publicar las 3 carreras.
      ⏸ bloqueado 2026-12-28 #f693f3: [humano] cerrar UCP1 (aprobar clase 1 y activar facturación Gemini) y luego correr UCP2 en sesión interactiva sobre la BD de trabajo
- [x] EQ-20261224-1: Aviso de privacidad y plan de brechas conforme al nuevo reglamento [requiere concilio] - cerrado 2026-12-28: EQ-20261224-1 aviso y casilla de privacidad en el registro con constancia atómica en BD (015), política y plan de brechas en borrador (eq-privacidad-consentimiento); pasó el tope por deriva: US$5,70
      Origen: equipo/automejora/2026-12-24.md, propuesta 1
      QA: juvinqa APROBADO
      npx vitest run (auth-service) → 5 files, 89 passed
      playwright flujo-critico + i18n-tema (uxcero) → 1 + 6 passed (flujo falló 1 vez en frío)
- [ ] EQ-20261224-2: Auditoría de accesibilidad WCAG 2.2 AA en login, quiz y visor [requiere concilio]
      Origen: equipo/automejora/2026-12-24.md, propuesta 2
      ⏸ bloqueado 2026-12-28 #ac83c4: [humano] juvinqa rechaza: dos veces seguidas (la última, el fondo transparente de PublicControls, ya corregido); relanzar el ítem para la re-QA y el cierre
- [ ] EQ-20261224-3: Definir el tope de usuarios del Plan Academia y planes por tramos [requiere concilio]
      Origen: equipo/automejora/2026-12-24.md, propuesta 3
      ⏸ bloqueado 2026-12-28 #d41dc3: [decision] elegir tope de usuarios para S/ 355, precio y tope de 1-2 planes superiores y si hay descuento anual (EQ-20261224-3)
