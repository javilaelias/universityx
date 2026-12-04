Riesgo: seguridad — el plan toca JWT, una API interna (`/notifications/trigger`), la emisión de credenciales y el esquema de la BD, y además cambia la topología del compose.

# Plan a v1.0.0 (Propuesta A) — plan externo, concilio en pasada única

**Fuente del plan (completa):** `universidadx.md`, en la raíz del repo. Este cambio no implementa nada: es el
contenedor del concilio del plan (punto 3a de `concilio/SKILL.md`). Cada ítem UX1–UX10 de `cola-trabajo.md` abre su
propio cambio OpenSpec, con el concilio corto que apunta a `openspec/changes/plan-v1-0-0/concilio.md`.

## Qué cambia

- UX1: compose liviano (perfiles `ia`/`tools`, `web` sin depender de ai) y build secuencial con límites de memoria.
- UX2: cierre del visor de contenido y "marcar como visto" (cambio `visor-contenido-marcar-visto`, ya con concilio).
- UX3 y UX4: i18n ES/EN de las 19 páginas web.
- UX5: tema por `prefers-color-scheme`, movimiento sobrio y `prefers-reduced-motion`.
- UX6: `algorithms: ['HS256']` en credentials, media, notification y sync; token interno en `/notifications/trigger`.
- UX7: migración 011 y emisión de credenciales sin duplicados.
- UX8: tests mínimos de helpdesk y sync, y CI que los corre.
- UX9: compose aislable y `CERO` real desde un clon limpio.
- UX10: cierre v1.0.0.

## Qué no cambia

Contratos HTTP de los servicios y del BFF, datos de la BD de trabajo (volumen `ux_postgres_data`), marca `BRAND_*`,
Android. Fuera de alcance: lo listado en la sección 4 de `universidadx.md`.

## Decisiones del dueño (2026-12-04)

Entra el bloque de seguridad (UX6, UX7). Memoria de WSL/Docker: 8 GB. Duplicado de credencial = mismo usuario + mismo
curso; se conserva la más antigua, siempre después de respaldar. Ámbito comercial.
