# ESTADO — UniversidadX

> Continuidad del proyecto para JuvinFactory. Conciso: estado + pendientes + hallazgos.
> Historial: `PROGRESS.md`, `docs/04-roadmap.md`, notas `docs/07-notas-v1.0.md` y `docs/08-notas-v1.0.0.md`,
> cambios archivados en `openspec/changes/archive/`. Plan comercial: `plan_rentable.md`.

## Estado (2026-12-06)

- **Versión:** **v1.0.0** cerrada (2026-12-06, Propuesta A; ámbito comercial, white-label). Notas: `docs/08-notas-v1.0.0.md`.
- **Backend:** 4 servicios — auth `4001`, lms `4002` (+ notificaciones `4003`, tickets `4004` y sync `4005`),
  credentials `4007` (Open Badges 3.0 + PDF), media `4008` (FFmpeg/HLS).
  JWT solo HS256 en todos; `/notifications/trigger` exige `INTERNAL_SERVICE_TOKEN`.
- **Web (Next.js 14):** 19 rutas en ES/EN (default ES) con selector y tema claro/oscuro (sigue al sistema, el toggle
  prevalece), reduce-motion global; visor de contenido y «marcar como visto»; panel admin e instructor; `/verify/[id]`; PWA.
- **Android (Kotlin):** login + biometría, offline (Room + SyncWorker), descargas, ExoPlayer, FCM (solo cliente). Sin cambios en v1.0.0.
- **Compose:** 7 contenedores por defecto (perfiles `ia` y `tools` aparte); sin `container_name`, URLs por servicio,
  volúmenes/red/puertos por variable (`UX_PREFIX`, `*_PORT`). BD de trabajo: volumen `ux_postgres_data`.
  Pila aislada: receta `uxcero` en `docs/06-despliegue.md`. `CERO.* --reset` no borra `ux_postgres_data` sin confirmación tecleada.
- **Lanzador:** `run.bat` (build de a uno, `up -d --wait`, web en `WEB_PORT`, default 3300); nunca destructivo.
- **Auth:** recuperar contraseña, política de contraseñas, bloqueo tras 5 fallos, renovación del JWT en la web, headers de seguridad.
- **Marca:** bloque `BRAND_*` del `.env` en web, emails, certificado PDF y PWA (`docs/07-marca.md`).
- **Despliegue/respaldo:** `docs/06-despliegue.md` (VPS, staging con secretos solo del `.env`); `scripts/backup.sh` / `restore.sh` probados.
- **Calidad:** Vitest en auth, lms, credentials y media (CI corre los 4); E2E Playwright
  (flujo crítico con clics hasta el certificado, recuperar contraseña, admin, i18n/tema, tema-movimiento, smoke de 19 rutas).
- **Inducción (v1.1):** curso marcado como inducción con matrícula automática de usuarios nuevos (migración 010).
- UC5 (`uc5-pwa-offline-cd`): la PWA muestra `/offline` sin red y no cachea `/api/`; `cd.yml` ya no escribe `.env`.
- **UC4a (2026-12-13):** auditoría admin en `/admin`; falta aplicar la migración 012. Ver `uc4a-auditoria-admin`.
- UC6 (`uc6-adr-consolidacion`): `adr/ADR-001-consolidacion-servicios.md` fija la consolidación a 4 servicios.
- UC7 (`uc7-notification-en-lms`): notification es módulo de lms-service (4003 → lms); push FCM real sin probar.
- UC8 (`uc8-helpdesk-en-lms`): helpdesk es módulo de lms (4004 → lms); cambiar estado de ticket ya no da 500.
- UC9 (`uc9-sync-en-lms`): sync es módulo de lms (4005 → lms); falta probar el APK (UM3).
- UC3 (`uc3-correos-reales`): correos ES/EN de matrícula y certificado según `users.language`; SMTP real sin probar (UM6).

## Pendientes

- **Carreras piloto (2026-12-27):** estructura curricular completa en `infra/seeds/plan-piloto.json` (3 carreras de 57 cursos y 210 créditos,
  111 cursos distintos, 1110 clases; legible en `docs/10-malla-carreras.md`) y clase 1 de Matemática Básica generada con cursoapp y corregida,
  en revisión del usuario (`malla-clases-piloto`). Son archivos: aún no están en la BD ni en la web (CP1–CP4 de `cola-trabajo.md`).
  Una clase son ~12 llamadas de IA; al generarla, 2 modelos de Gemini respondieron 429 por cuota: revisar la facturación antes de seguir.
  2026-12-28 (`clase-1-amena`): la clase 1 se reescribió con Claude en tono cercano (−51 % de texto, mismas 15 claves y correcciones)
  con 4 figuras SVG en `figuras/`; guía de estilo en el cambio archivado. Espera la aprobación del usuario antes de las otras 9.
  El short por clase depende de cursoapp: pedido en `docs/pedidos/cursoapp-claude-clave-propia-shorts.md` (Claude, clave propia, importar clases).
- MB-CL02 (`mb-cl02-potencias`): clase 2 de Matemática Básica escrita, 4 figuras, `in_review`; sin publicar en la BD.
- MB-CL03 (`mb-cl03-factorizacion`): clase 3 de Matemática Básica escrita, 4 figuras, `in_review`; sin publicar en la BD.
- MB-CL04 (`mb-cl04-ecuaciones`): clase 4 de Matemática Básica escrita, 4 figuras, `in_review`; sin publicar en la BD.
- MB-CL05 (`mb-cl05-inecuaciones`): clase 5 de Matemática Básica escrita, 4 figuras, `in_review`; sin publicar en la BD.
- MB-CL06 (`mb-cl06-sistemas`): clase 6 de Matemática Básica escrita, 4 figuras, `in_review`; sin publicar en la BD.
- MB-CL07 (`mb-cl07-funciones`): clase 7 de Matemática Básica escrita, 4 figuras, `in_review`; sin publicar en la BD.
- MB-CL08 (`mb-cl08-polinomicas`): clase 8 de Matemática Básica escrita, 4 figuras, `in_review`; sin publicar en la BD.
- MB-CL09 (`mb-cl09-exponenciales`): clase 9 de Matemática Básica escrita, 4 figuras, `in_review`; sin publicar en la BD.
- MB-CL10 (`mb-cl10-trigonometria`): clase 10 de Matemática Básica escrita, 4 figuras, `in_review`; sin publicar en la BD.
- MB-SIL (`mb-sil-silabo`): sílabo en `in_review` y formato de piezas no-clase (`infra/seeds/piezas.mjs`).
- MB-PAR (`mb-par-parcial`): examen parcial (20 preguntas y clave) en `in_review`; sin publicar en la BD.
- MB-PRO1 (`mb-pro1-planteamiento`): proyecto, semana 13, en `in_review`; sin publicar en la BD.
- EQ-20261224-1 (`eq-privacidad-consentimiento`): aviso y casilla de privacidad en el registro, con constancia en BD (migración 015). Política y plan de brechas en borrador; los revisa un abogado.
- CP4 (`cp4-seed-programs`): `npm run seed:programs [-- --publish]` carga el plan (3 carreras, 111 cursos en borrador); probado en uxcero, falta la BD de trabajo (4.3).
- CP3 (`cp3-web-carreras`): web `/programs` con malla por ciclo y 3 estados; visor de `body_markdown` con react-markdown (ADR-002). Pendiente: lms expone `body_markdown` sin matrícula.
- (pequeño) 2026-12-28: pedido para la sesión de cursoapp (`docs/pedidos/cursoapp-claude-clave-propia-shorts.md`), sin tocar ese repo.
- **Fase C, v2.0.0 — en curso (2026-12-13):** solo lotes 0 y 1 en `cola-trabajo.md` (14 ítems: bug del dashboard, Android al estándar y
  configurable, contrato de sync, auditoría admin, PWA/`cd.yml`, ADR y consolidación de 8 a 4 servicios, correos reales,
  retiro de ai-service/MongoDB, revocación inmediata del JWT). Plan pre-aprobado: `openspec/changes/plan-v2-0-0/concilio.md`.
  Lotes 2 (multi-tenant) y 3 (SSO, SCORM/xAPI, reportes) pospuestos hasta el primer cliente (UM1). Cola v1.0.0: `docs/cola-v1-0-0.md`.
- UC0 hecho (`uc0-dashboard-fechas`): dashboard sin crash con tareas pendientes. `due_date` sigue NULL: la web muestra «Hoy».
- UC1a hecho (`uc1a-gradle-wrapper`): `./gradlew assembleDebug` compila; en esta PC exige `JAVA_HOME` y `ANDROID_HOME` explícitos.
- UC1b hecho (`uc1b-android-i18n-tema`): Android en ES/EN y claro/oscuro según el dispositivo; sin probar en pantalla.
- UC2 hecho (`uc2-android-configurable`): URLs y marca del APK por propiedades de Gradle (`docs/07-marca.md`); release exige HTTPS.
- UC9a hecho (`uc9a-contrato-sync`): Android sincroniza con el contrato del servidor y el % del curso ya es correcto; sin probar en teléfono.
- UC10 hecho (`uc10-ai-fuera`): sin ai-service ni MongoDB; dashboard solo con lms. Export en `backups/`, volumen intacto.
- UC4b (`uc4b-revocacion-jwt`): desactivar o cambiar rol corta el access JWT (≤10 s) y la sesión web; auth crea la columna 013 al arrancar.
- Acciones manuales: `PENDIENTES-USUARIO.md` (M2 `git pull` en la PC del cuarto sigue abierto).

## Cierre de lote fase C, lotes 0 y 1 (2026-12-13)

- [x] CERO.ps1/CERO.sh ejecutado desde cero — `CERO.sh` en clon limpio, proyecto `uxrel` (puertos propios): 7/7 healthy, 4001–4005 en 200; rc=0 en la tercera pasada (las dos primeras cortadas por el tope de 10 min de la sesión). Sin E2E.
- [x] migraciones aplicadas sobre BD vacía — en `uxrel`: 24 tablas, `admin_audit_log` (012) y `users.token_version` (013), sin `ERROR:` en el log de postgres.
- [x] .env.example reconciliado con .env — todas las variables de los compose están en el ejemplo; en `.env` sobran nombres que los compose no usan (`MONGO_*`, `ME_*`, etc.).
- Notas, despliegue y rollback: `docs/09-notas-fase-c.md`.

## Cierre de lote v1.0.0 (2026-12-06)

- [x] CERO.sh ejecutado desde cero, aislado — clon limpio con `COMPOSE_PROJECT_NAME=uxcero UX_PREFIX=uxcero WEB_PORT=3390 POSTGRES_PORT=55432 …`, `bash e2e/ci-env.sh && ./CERO.sh` → rc=0, 10/10 healthy; E2E `npx playwright test` → 19 passed; `./CERO.sh --reset --yes` → borró solo `uxcero_*`, `ux_postgres_data` intacto.
- [x] migraciones aplicadas sobre BD vacía — en `uxcero`: esquema base + 002–011 → 23 tablas, índice `uq_badges_course_id` (011) y columna `courses.induction_since` (010) presentes.
- [x] .env.example reconciliado — variables `${…}` de `docker-compose.yml` + staging comparadas con `.env.example`: faltaban solo opcionales (`UX_PREFIX`, `AUTH/LMS/NOTIFICATION/HELPDESK/SYNC/AI/CREDENTIALS_PORT`, `NODE_BUILD_MEMORY_MB`), agregadas comentadas con su default.

## Cierre de lote carreras piloto, privacidad y accesibilidad (2026-12-28)

- [ ] CERO.ps1/CERO.sh ejecutado desde cero — SKIP: no se corrió en este cierre; la corrida completa excede el presupuesto de la iteración (última registrada: 2026-12-13, proyecto `uxrel`).
- [x] migraciones aplicadas sobre BD vacía — contenedor descartable `uxcero-mig` (postgres:16-alpine): esquema base + 002–015 sin `ERROR:`, 27 tablas; retirado con su volumen.
- [x] .env.example reconciliado con .env — sin variables de compose ausentes del ejemplo; en `.env` sobran nombres antiguos (`MONGO_*`, `ME_*`, etc.).
- Nivel 3 del lote 2026-12-28: PENDIENTE — presupuesto insuficiente para juvinqa (quedaban menos de US$2); pantallas: `/login`, `/register`, `/programs`, `/programs/[slug]`, `/courses/[id]`, quiz, `/verify/[id]`, barra de navegación y notificaciones.
- En la BD de trabajo faltan las migraciones nuevas (`PENDIENTES-USUARIO.md`); UCP1 y UCP2 siguen bloqueados.

## Cierre de lote contenido de Matemática Básica (2026-12-30)

- [ ] CERO.ps1/CERO.sh ejecutado desde cero — SKIP: no se corrió; la corrida completa excede el presupuesto de la iteración y el lote no cambió infraestructura (última registrada: 2026-12-13, proyecto `uxrel`).
- [x] migraciones aplicadas sobre BD vacía — contenedor descartable `uxcero-mig-*` (postgres:16-alpine): esquema base + 002–015 con `ON_ERROR_STOP`, 27 tablas; retirado con su volumen.
- [x] .env.example reconciliado con .env — sin variables de compose ausentes del ejemplo; en `.env` sobran nombres que no figuran en él (`MONGO_*`, `ME_*`, etc.).
- Notas: clases 2–10, sílabo, parcial y proyecto (semanas 13–15) en `in_review`, como archivos en `infra/seeds/`; nada publicado en la BD. Tests de seeds: 13/13.
- Despliegue: sin código de servicios, web, migraciones ni compose. Rollback: `git revert` de los commits de contenido; no hay datos que deshacer.
- Sigue pendiente el nivel 3 del lote 2026-12-28; este lote no tocó UI.

## Hallazgos abiertos

- `.gitattributes` fuerza LF en `*.sh`: un clon viejo en Windows con `init-db.sh` en CRLF no inicializa la BD (re-checkout).
- Sync Android roto: `SyncApi.kt` manda snake_case sin `deviceId`/`occurredAt` y el servidor responde 400 (concilio v2.0.0; lo arregla UC9a).
- Panel admin sin auditoría; desactivar deja vivo el access JWT ≤ 15 min (Propuesta B).
- Push FCM sin probar en un dispositivo real; Android sin marca configurable ni gradlew (Propuesta B).
- Email solo por consola en dev; SSO SAML/OIDC stub (Propuesta B).
- lms cachea `GET /courses/:id` en Redis: un cambio de `content_items` hecho directo en la BD no se ve hasta que vence la caché (la E2E siembra en `global-setup.ts`).

## Presentaciones

- Presentación de portafolio mvp: omitida (2026-10-21) — el usuario la pidió para el cierre de v1.0.
- Presentación de portafolio v1_0: https://claude.ai/artifact/9rHUcXXpFgRrdVaCnz8n6j (2026-10-22)

## Cierres de rollout

- CP1 (2026-12-27): migración 014 (carreras, malla), `GET /api/programs[/:slug]` y `body_markdown`; detalle en `carreras-piloto` y archivo `cp1-modelo-academico`.
- CP2 (2026-12-28): importador cursoapp→LMS (16 semanas) y figuras servidas por media-service; detalle en archivo `cp2-importador-cursoapp`.
- MB-PRO2 (2026-12-30): proyecto de Matemática Básica, semana 14, en `in_review`; archivo `mb-pro2-avance`.
- MB-PRO3 (2026-12-30): proyecto de Matemática Básica, semana 15 (entrega final y rúbrica), en `in_review`; archivo `mb-pro3-entrega-final`.
- MB-FIN (2026-12-31): evaluación final de Matemática Básica (20 preguntas, clases 1–10, con clave), en `in_review`; re-QA APROBADO CON NOTAS (P4, P10, P16, P19 parecidas en modelo a ejercicios de clase, opcional variar); archivo `mb-fin-evaluacion-final`. Matemática Básica completa: 10 clases, sílabo, parcial, 3 proyectos y final.
