## Tareas
- [x] Contrato grabado contra helpdesk-service
- [x] Módulo en `lms-service/src/modules/helpdesk/`, aviso encolado en proceso
- [x] compose/staging (4004 → lms), CI, CD, dependabot, scripts y docs
- [x] Verificación: Vitest lms 91/91, `tsc` lms y web, actionlint, config de staging, pila aislada `uxuc8` (E2E 22/22 y smoke)

## Cierre
Puerta de salida: `/code-review high`: 6 hallazgos, ninguno del diff; corregidos 0; descartados 6 por ser de ítems anteriores (due_date «Hoy», regex de la caché `pages`, puerto 5437, selector en Android, caché `api-routes` instalada, X-Forwarded-For). El smoke halló un 500 previo en `PUT /api/tickets/:id/status` (enum): corregido, con E2E. juvinqa: APROBADO. UI: sin cambios visuales; E2E 22/22 en pila aislada (soporte ES/EN, rutas claro/oscuro con reduce-motion, cambio de estado desde admin).
