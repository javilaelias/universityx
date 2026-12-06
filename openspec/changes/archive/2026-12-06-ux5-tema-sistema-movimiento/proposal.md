Riesgo: mecánico — estándar de fábrica ya aprobado (tema + movimiento), patrón de tema por clase ya usado, sin contrato HTTP.

# UX5 — tema por sistema y movimiento

Alcance: solo el ítem UX5 de `cola-trabajo.md`.

## Qué cambia
- `ThemeScript.tsx` (anti-parpadeo) y `app-context.tsx`: sin `ux-theme` guardado, el tema sigue a
  `prefers-color-scheme` y escucha sus cambios; el toggle guarda `ux-theme` y prevalece (también tras recargar).
- `globals.css`: transición de color de fondo/texto al cambiar de tema (200 ms), feedback de presión en botones
  (`scale(0.97)`, 150 ms), entrada de modal (fondo 200 ms + panel 250 ms) y aparición del "visto" (200 ms).
  Una sola regla global `@media (prefers-reduced-motion: reduce)` que anula duraciones y transformaciones.
- Modal "nuevo ticket" con entrada animada; "marcar como visto" con spinner mientras guarda y aparición del ✓.
- E2E `tema-movimiento.spec.ts`: sistema dark/light sin preferencia, toggle que prevalece tras recargar sin
  parpadeo, y reduce-motion sin desplazamiento ni escala.

## Reutilización
Skill `emil-design-eng` (duraciones/curvas); clases de Tailwind y CSS propio. Sin librerías nuevas.

## Fuera de alcance
Android; animaciones de rutas (App Router sin View Transitions estable); rediseño de pantallas.

## Verificación
`npx tsc --noEmit` en `web` y `e2e`; E2E nueva + `i18n-tema` contra next dev local.
