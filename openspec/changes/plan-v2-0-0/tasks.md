# Tareas — plan v2.0.0, lotes 0 y 1

Cada ítem es un cambio OpenSpec propio en la cola (`cola-trabajo.md`). Orden obligatorio: lote 0 completo
antes del lote 1; dentro del lote 1, UC6 (ADR) antes de UC7–UC10.

## Lote 0 — lo de B pendiente
- UC1 Android al estándar (mecánico): `res/values-en/strings.xml`, tema noche (`values-night`), wrapper de Gradle
  versionado (`gradlew`, `gradlew.bat`, `gradle-wrapper.jar`) y CI con `./gradlew assembleDebug`.
- UC2 Marca configurable en Android (mecánico): nombre, color e ícono por `productFlavor` o recursos generados del
  `BRAND_*`; base URLs por `BuildConfig`.
- UC3 Correos reales (mecánico): lms (matrícula) y credentials (certificado) llaman a `/notifications/trigger`
  con `INTERNAL_SERVICE_TOKEN`; SMTP por variables.
- UC4 Auditoría admin y revocación (seguridad, [requiere concilio]).
- UC5 PWA y `cd.yml` (pequeño → mecánico en headless).

## Lote 1 — consolidación
- UC6 ADR de consolidación (novedoso, solo docs).
- UC7 notification como módulo de lms (novedoso).
- UC8 helpdesk como módulo de lms (novedoso).
- UC9 sync como módulo de lms (novedoso, [requiere concilio]).
- UC10 ai-service fuera (novedoso).

## Criterios globales
Vitest de los servicios afectados + E2E del flujo crítico tras cada ítem; smoke ES/EN + claro/oscuro +
reduce-motion en pantallas tocadas; puerta de salida según `Riesgo:`. Nunca `down -v` sobre `ux_postgres_data`.
Sin push desde la cola (lo hace el driver al cerrar).
