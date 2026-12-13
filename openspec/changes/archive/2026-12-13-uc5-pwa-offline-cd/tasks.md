- [x] Fallback de documento en `web/next.config.mjs` y `.gitignore`
- [x] Quitar `Write .env.staging` de `cd.yml` y anotarlo en `docs/06-despliegue.md`
- [x] Build, `sw.js` con `/offline`, prueba sin red ES/EN, `tsc`, `actionlint`

## Cierre
Puerta de salida: `/code-review low`, sin hallazgos. juvinqa APROBADO (y re-QA): corregido que reparar el SW activaba la caché de `/api/` autenticada (regla quitada). Descartado, previo y fuera de alcance: regla `pages` que nunca coincide, HTML que guarda `cacheOnFrontEndNav` sin lector, enlace «si está en caché». UI: navegación sin red (servidor apagado) en `/login`, `/dashboard`, `/admin`, `/courses/abc` y `/`: página offline en ES/claro y EN/oscuro con reduce-motion; con red, rutas públicas normales. Sin E2E: la pila viva usa la BD de trabajo y la E2E siembra datos. `actionlint` limpio en `cd.yml`.
