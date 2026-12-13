Riesgo: seguridad — el plan toca revocación de JWT en todos los servicios (UC4) y consolida servicios de los que dependen la web, Android y el sync offline (UC7–UC10).

# Plan v2.0.0 (fase C) — lotes 0 y 1

## Por qué
v1.0.0 cerró el 2026-12-06 (Propuesta A, ámbito `comercial`, white-label). La fase C apunta a un LMS vendible
a academias. Sin cliente firmado, solo corren los lotes que no dependen de él: **lote 0** (lo de la Propuesta B
que no entró) y **lote 1** (consolidación de 8 a 4–5 servicios, para que un despliegue por cliente sea barato).
Fuente del plan: `D:\JuvinFactory\triaje\prompts-fase-c\universidadx.md` (plan externo, concilio 3a).

## Qué cambia
- Lote 0: Android al estándar (values-en, tema noche, wrapper de Gradle, CI con `./gradlew`), marca configurable
  en Android, correos reales de matrícula y certificado vía `/notifications/trigger`, auditoría admin con
  revocación inmediata del access JWT, y limpieza de `cd.yml` / verificación de la PWA.
- Lote 1: ADR de consolidación; notification, helpdesk y sync pasan a ser módulos de lms-service conservando
  rutas y puertos publicados; ai-service se retira del compose con export previo de MongoDB.

## Fuera de alcance (pospuesto, no entra en la cola)
- **Lote 2 — multi-tenant (UC11–UC13)** y **lote 3 — SSO, SCORM/xAPI, reportes y cierre v2.0.0 (UC14–UC17)**:
  esperan a UM1 (primer cliente). `plan_rentable.md`: un despliegue por cliente hasta 3 clientes.
- Inducción MEF (despliegue aparte en AIO-1090).

## Impacto
- Código: `services/*`, `android/`, `web/` (rutas proxy), `.github/workflows/`, `docker-compose*.yml`,
  `infra/migrations/` (nuevas 012+), `adr/` (nuevo).
- Contratos que NO pueden romperse: puertos 4001/4002/4003/4005 que Android tiene fijos
  (`android/app/src/main/java/com/universidadx/di/NetworkModule.kt:20-23`), `POST /sync/batch` y `GET /sync/status`
  del SyncWorker, variables `*_SERVICE_URL` de `web/src/app/api/**`.
- Todos los servicios comparten la misma BD PostgreSQL (`DATABASE_URL` igual en `docker-compose.yml`): la
  consolidación es de procesos, no de datos.

## Decisiones provisionales (dudas del dueño)
1. ai-service: **retirar** (sin uso medido; la web ya degrada con timeout de 3 s en
   `web/src/app/api/recommendations/[userId]/route.ts`). Re-evaluar con un cliente.
2. Multi-tenant: no antes del 3.er cliente.
