Riesgo: seguridad — auth y API interna (`jwt.verify` y `/notifications/trigger`).

# UX6 — JWT con algoritmo fijo y token interno

Alcance: solo el ítem UX6 de `cola-trabajo.md`. Plan pre-aprobado (`openspec/changes/plan-v1-0-0/concilio.md`, punto 9).

## Por qué
- credentials, media, notification y sync llaman `jwt.verify` sin `algorithms`: aceptan cualquier HMAC
  (HS384/HS512) firmado con el secreto compartido. auth, lms, helpdesk y ai ya fijan HS256.
- `POST /notifications/trigger` no tiene auth: cualquiera que llegue al puerto 4003 encola correos.

## Qué cambia
- `algorithms: ['HS256']` en los 4 middlewares.
- notification: middleware `requireInternalToken` en `/trigger` (cabecera `X-Internal-Token`); compara el SHA-256 de
  ambos valores con `crypto.timingSafeEqual`; sin token configurado rechaza todo (falla cerrado). El token no se loguea.
- auth (`password-reset.controller.ts`) y helpdesk (`ticket.controller.ts`) envían la cabecera.
- `INTERNAL_SERVICE_TOKEN`: `environment` del compose para notification, auth y helpdesk (default solo de desarrollo),
  `.env.example`, `e2e/ci-env.sh` y con `:?` en `docker-compose.staging.yml`.

## Contratos
El cuerpo y la respuesta de `/trigger` no cambian; se agrega la exigencia de la cabecera (único llamador: auth y
helpdesk, internos). Rutas de usuario sin cambios salvo rechazar tokens no HS256.

## Fuera de alcance
Revocar JWT, auditoría admin, rotación del token (lo carga el usuario en el servidor: fila `[manual]`).
