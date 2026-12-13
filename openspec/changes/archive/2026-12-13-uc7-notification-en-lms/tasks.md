## Tareas
- [x] Tag `pre-consolidacion`, respaldo `backups/ux-pg-2026-12-13_130213.dump` y contrato grabado contra notification-service
- [x] Módulo en `lms-service/src/modules/notification/` (rutas, worker, FCM, plantillas, env, apagado)
- [x] compose/staging (4003 → lms, URL de auth/helpdesk), CI, CD, dependabot, scripts y docs
- [x] Huérfanos: `--remove-orphans` en los arranques y `COMPOSE_REMOVE_ORPHANS=true`
- [x] Verificación: Vitest lms/auth/helpdesk, `tsc` web, pila aislada `uxuc7` (E2E 21/21 y smoke)

## Cierre
Puerta de salida: `/code-review high`: 9 hallazgos; corregidos 2 (huérfano en 4003: `--remove-orphans` + `COMPOSE_REMOVE_ORPHANS`; faltaba `tasks.md`); descartados 7, de ítems anteriores y ajenos al diff (due_date «Hoy», «justo ahora», regex y caché de la PWA, X-Forwarded-For, puerto 5437, selector en Android). juvinqa: APROBADO tras quitar dos literales falsos del test. UI: sin pantallas nuevas; E2E 21/21 en pila aislada (campana ES/EN, rutas claro/oscuro con reduce-motion). Push FCM real sin probar (sin credenciales).
