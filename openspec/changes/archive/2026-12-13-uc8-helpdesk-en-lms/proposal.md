Riesgo: novedoso — fusiona un servicio en lms conservando el contrato HTTP que consume la web.

# UC8 — helpdesk como módulo de lms

## Por qué
Segundo paso de ADR-001 (`adr/ADR-001-consolidacion-servicios.md`): de 8 a 4 servicios.

## Qué cambia
- `services/helpdesk-service` pasa a `services/lms-service/src/modules/helpdesk/` y se monta en `/api/tickets`.
- Los tickets encolan la notificación en proceso (antes: HTTP a `/notifications/trigger`).
- compose y staging publican `HELPDESK_PORT` (4004) hacia lms; `HELPDESK_SERVICE_URL` apunta a lms.
- El servicio sale de CI, CD, dependabot, scripts y docs.

## No cambia
Rutas, status y formas de respuesta (snapshot grabado antes: `__tests__/helpdesk/contract/`), BD y variables.
Cambios a propósito: `/health` en 4004 responde `lms-service`; las peticiones de tickets ya no se escriben en el log
una por una; la respuesta suma las cabeceras de `helmet` de lms; `PUT /:id/status` deja de responder 500 contra la BD
real (bug previo de tipos del enum, hallado en el smoke).

## Reutilización
Código movido con `git mv`; `requireAuth`, cola y `jobOptionsFor` del módulo notification. Sin dependencias nuevas.
