# Tareas — eq-accesibilidad-wcag22

- [x] 1. `@axe-core/playwright` como devDependency de `e2e/`; `e2e/tests/accesibilidad.spec.ts` (axe + pegar + foco no oculto).
- [x] 2. Correcciones en login y registro (labels, autocomplete, botón mostrar contraseña, `role="alert"`).
- [x] 3. Quiz: `legend`, foco visible en opciones; Navbar: `aria-label` en toggles; `scroll-padding-top`.
- [x] 4. `/verify` y textos grises: contraste AA.
- [x] 5. Correr la spec (y `tsc`); NVDA + conexión lenta → `PENDIENTES-USUARIO.md` `[manual]`.

## Cierre

punto de retoma (2026-12-28): juvinqa rechazó 2 veces seguidas (1: tabla de `/verify`, logo sin nombre a 375 px, contraste del resultado del quiz; 2: fondo transparente de `PublicControls`). Todo corregido y en verde (accesibilidad, flujo-critico, i18n-tema, tema-movimiento 17/17; resto de la E2E 24/24 antes del último arreglo). `/code-review low` sin hallazgos (antes de las correcciones de QA). Falta: re-QA de juvinqa sobre el último arreglo (`PublicControls.tsx`), línea `Puerta de salida:`, archivar, ESTADO.
