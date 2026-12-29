Riesgo: mecánico — paso de axe-core dentro del E2E Playwright que ya existe y correcciones de marcado/CSS en 5 pantallas, sin contrato HTTP ni esquema.

# EQ-20261224-2 — Auditoría de accesibilidad WCAG 2.2 AA en login, registro, quiz, visor y `/verify`

Origen: `equipo/automejora/2026-12-24.md`, propuesta 2 (APROBADA).

## Por qué
No hay ninguna auditoría WCAG. Un estudiante que usa solo teclado o lector de pantalla no tiene garantía de poder entrar,
resolver un quiz y ver/descargar su certificado. WCAG 2.2 añade 2.4.11 (foco no oculto), 2.5.8 (objetivo ≥ 24×24 px) y
3.3.8 (autenticación accesible: pegar y gestores de contraseñas).

## Qué cambia
- `e2e/tests/accesibilidad.spec.ts`: axe-core (`@axe-core/playwright`, MPL-2.0, devDependency solo de `e2e/`) con
  etiquetas `wcag2a, wcag2aa, wcag21a, wcag21aa, wcag22aa` en login, registro, quiz, visor del curso y `/verify`
  (claro y oscuro); falla con cualquier violación `serious`/`critical`. Además, comprobaciones propias: los campos de
  contraseña aceptan pegar y tienen `autocomplete`; el foco por teclado no queda tapado por el Navbar fijo.
- Correcciones en esas pantallas: etiquetas asociadas (`htmlFor`/`id`), `autocomplete` en login, botón «mostrar
  contraseña» con nombre accesible y objetivo ≥ 24 px, errores con `role="alert"`, foco visible en las opciones del quiz
  (radio `sr-only`) y `legend` en su `fieldset`, `aria-label` en los toggles de idioma/tema del Navbar,
  `scroll-padding-top` para que el foco no quede bajo el Navbar `sticky`, contraste AA de textos grises.

## Fuera de alcance
Prueba manual con NVDA y con conexión lenta simulada → `[manual]` en `PENDIENTES-USUARIO.md`. Resto de pantallas.

## Integración
Se integra en la web y el E2E existentes; no hay app nueva.
