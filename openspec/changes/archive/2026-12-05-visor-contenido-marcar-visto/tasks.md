## Tareas
- [x] 1. Dependencia hls.js en web/package.json
- [x] 2. BFF GET /api/courses/[id]/progress
- [x] 3. Componente ContentViewer (video HLS / documento / enlace, validación http/https)
- [x] 4. Página de curso: visor, botón Marcar como visto, barra de avance, aviso de certificado, i18n ES/EN
- [x] 5. E2E: flujo-critico llega al 100 % desde la UI; smoke ES/EN + tema del visor (spec escrita y tsc verde; corrida en vivo pendiente)
- [x] 6. type-check, build y tests verdes

## Cierre

Puerta de salida: /code-review low (2026-12-05, UX2): 1 hallazgo nit (doble POST al terminar el video mientras se guarda) corregido; nada descartado. juvinqa Nivel 1 APROBADO; se agregó motion-reduce:transition-none a la barra de avance. Verificado: tsc web y e2e 0, Vitest lms 29/29. UI: flujo curso → abrir visor → marcar visto → 100 % revisado en código y spec; sin verificación en vivo (Docker inestable, M1): E2E y smoke ES/EN + tema + reduce-motion quedan en PENDIENTES-USUARIO.md.
