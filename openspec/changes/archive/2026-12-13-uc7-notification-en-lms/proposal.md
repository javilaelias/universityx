Riesgo: novedoso — fusiona un servicio en lms conservando el contrato HTTP que consumen web, Android, auth y helpdesk.

# UC7 — notification como módulo de lms

## Por qué
Primer paso de ADR-001 (`adr/ADR-001-consolidacion-servicios.md`): de 8 a 4 servicios.

## Qué cambia
- `services/notification-service` pasa a `services/lms-service/src/modules/notification/` (rutas, plantillas, FCM,
  worker BullMQ) y se monta en `/notifications`.
- compose y staging publican `NOTIFICATION_PORT` (4003) hacia lms; auth y helpdesk apuntan a `http://lms-service:4002`.
- El servicio sale de CI, CD, dependabot, scripts de arranque y docs.

## No cambia
Rutas, status y formas de respuesta (snapshot grabado antes: `__tests__/notification/contract/`), BD, cola
`notifications`, variables. Cambios a propósito: `/health` en 4003 responde `lms-service`; JSON mal formado y fallos
de BD responden `{message}` (antes HTML o caída del proceso).

## Reutilización
El código se mueve tal cual (`git mv`); `bullmq`, `firebase-admin` y `nodemailer` con las versiones ya usadas.
