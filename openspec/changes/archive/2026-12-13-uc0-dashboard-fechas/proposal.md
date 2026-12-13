Riesgo: mecánico — corrige un bug de la web (fechas y nombres de campo) sin cambiar contratos ni servicios.

# UC0 — el dashboard revienta con tareas pendientes

## Por qué
`GET /api/dashboard/:userId` serializa las fechas como texto ISO y `IntelligentDashboard` llama `getTime()`:
un usuario con tareas pendientes ve "Application error".

## Qué cambia
- `web/src/hooks/useDashboard.ts`: al recibir la respuesta, `new Date(...)` sobre todos los campos fecha (un solo punto).
- `web/src/app/api/dashboard/[userId]/route.ts` (mismo flujo, hallado al diagnosticar): lee `content_id`,
  `content_title`, `course_title`, `content_type` y `starts_at`, pero lms-service envía `id`, `title`,
  `course_name`, `type` y `scheduled_at`. Sin esto, al quitar el crash las tarjetas salen sin título y la
  sesión en vivo con "Invalid Date". Se corrige el consumidor; lms-service no cambia.
- E2E `e2e/tests/dashboard-tareas.spec.ts`: usuario nuevo con curso de inducción y quiz pendiente.

## Fuera de alcance
`due_date` es siempre NULL en lms-service (la web la muestra como "Hoy"): decisión de producto, no de este bug.

Integración: corrección dentro del módulo web existente. Reutilización: helpers E2E del repo; nada nuevo.
