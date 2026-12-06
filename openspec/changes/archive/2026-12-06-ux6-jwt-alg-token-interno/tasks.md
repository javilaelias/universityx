- [x] 1. `algorithms: ['HS256']` en credentials, media, notification y sync + test `alg: none` y HS512 por servicio
- [x] 2. notification: `INTERNAL_SERVICE_TOKEN` en env, middleware `requireInternalToken` (SHA-256 + timingSafeEqual) en `/trigger` + tests 401/401/202
- [x] 3. auth y helpdesk: env + cabecera `X-Internal-Token` en el fetch; tests que miran el fetch
- [x] 4. compose (dev default), staging `:?`, `.env.example`, `e2e/ci-env.sh`; `docker compose config` falla sin token en staging
- [x] 5. Fila `[manual]` en `PENDIENTES-USUARIO.md` (valor real del servidor)
- [x] 6. Puerta de salida (`/code-review high` + `/security-review`) + juvinqa

## Cierre
Puerta de salida: /code-review high + /security-review (2026-12-06, UX6). code-review: 4 hallazgos; corregidos 2 (token obligatorio en production en notification/auth/helpdesk con test; helpdesk loguea el status no-OK de /trigger), descartados 2 (token de ci-env.sh pisado por el `environment` del compose: los tres comparten el default y funciona; default dev público con 4003 expuesto: antes no había protección y staging exige `:?`). security-review: sin hallazgos ≥8. juvinqa APROBADO (Nivel 1, sin UI) tras acortar fixtures de prueba que el chequeo de secretos marcaba. Verificado: vitest notification 40, auth 65, helpdesk 14, credentials 22, media 14, sync 12; tsc 0 en los seis; staging `config` rc=1 sin token y rc=0 con él. Sin UI. Sin verificación en vivo de la pila (fila en PENDIENTES-USUARIO.md).
