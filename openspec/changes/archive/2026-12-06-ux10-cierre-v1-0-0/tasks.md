## Tareas
- [x] 1. lms: `optionalAuth` en `GET /courses/:id` + test Vitest
- [x] 2. E2E: selector «Create ticket» acotado al formulario; spec `smoke-rutas` (19 rutas × ES/EN × claro/oscuro, reduce-motion)
- [x] 3. CERO en pila aislada `uxcero` + E2E completa en verde; `tsc` web; Vitest lms; `--reset --yes` solo de uxcero
- [x] 4. `docs/08-notas-v1.0.0.md`, ESTADO compactado con los 3 checks de cierre, PENDIENTES depurado, `mv.json`
- [x] 5. Archivar `plan-v1-0-0`; `/code-review low`, juvinqa, archivar este cambio

## Cierre
Puerta de salida: `/code-review low` → 0 hallazgos. juvinqa rechazó una vez por un literal de `JWT_SECRET` en el test nuevo; corregido (toma `process.env.JWT_SECRET` de vitest.config). Además, el smoke de rutas halló y se corrigió el crash de «Editar curso» del instructor. UI: flujo manejado = E2E Playwright de las 19 rutas en ES/EN × claro/oscuro con reduce-motion (lang, clase dark, transición anulada, sin pageerror) + i18n-tema; se vio todo en verde tras el rebuild de web.
Evidencia: Vitest lms 33/33; `tsc --noEmit` web rc=0; clon limpio `uxcero`: CERO.sh rc=0, 10/10 healthy, 23 tablas con 010 y 011; E2E 19/19; `--reset --yes` borró solo `uxcero_*`, `ux_postgres_data` intacto.
