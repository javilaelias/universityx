Riesgo: mecánico — ajuste de la configuración PWA existente y borrado de un paso muerto de `cd.yml`, sin contratos ni dependencias.

## Por qué
El `sw.js` no precachea `/offline`, así que `createHandlerBoundToURL("/offline")` lanza `non-precached-url`. Además
`navigateFallback` es para SPA: con `/offline` precacheada serviría esa página en toda navegación, también con red.
`cd.yml` escribe un `.env.staging` en el runner que nunca llega al VPS.

## Qué cambia
- `web/next.config.mjs`: `fallbacks.document: '/offline'` (precache + fallback solo si la red falla) en lugar de
  `navigateFallback`, y regla `NetworkOnly` para navegaciones que no sean `/api/` (cubre `/`, `/login`, `/admin`).
- Fuera la regla `api-routes`: nunca llegó a registrarse (el SW fallaba antes); al repararlo habría empezado a cachear
  respuestas autenticadas.
- `.gitignore`: `web/public/fallback-*.js` (generado en build).
- `.github/workflows/cd.yml`: fuera el paso `Write .env.staging`; `docs/06-despliegue.md` lo anota.
