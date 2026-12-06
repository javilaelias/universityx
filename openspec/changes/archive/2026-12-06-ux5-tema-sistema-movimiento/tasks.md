## Tareas
- [x] 1. `ThemeScript` y `app-context`: sistema por defecto, escucha de cambios, toggle prevalece
- [x] 2. `globals.css`: transiciones sobrias + una regla global reduce-motion
- [x] 3. Modal de ticket y "marcar como visto" con feedback/entrada
- [x] 4. E2E `tema-movimiento.spec.ts`
- [x] 5. tsc web y e2e en verde; E2E contra next dev

## Cierre
Puerta de salida: /code-review low (2026-12-06, UX5): 0 hallazgos; nada corregido ni descartado. juvinqa APROBADO. Verificado: tsc web y e2e 0; con next dev :3399 sin backend, E2E tema-movimiento (sistema dark/light sin preferencia, toggle claro prevalece tras recargar sin parpadeo, reduce-motion sin transición ni animación) + i18n-tema públicas 7/7. Transiciones: tema 200 ms, botones color/escala 150 ms, modal fondo 200 ms + panel 250 ms, ✓ visto 200 ms. UI: flujo login/verify en ES/EN, claro/oscuro y reduce-motion emulado; curso y tickets (con sesión) verificación estática, en vivo en UX10.
