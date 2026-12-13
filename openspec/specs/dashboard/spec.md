# dashboard Specification

## Purpose
TBD - created by archiving change uc0-dashboard-fechas. Update Purpose after archive.
## Requirements
### Requirement: El dashboard renderiza con tareas pendientes
El dashboard SHALL mostrar las tareas pendientes y las sesiones en vivo con su título, curso y fecha, sin error de cliente.

#### Scenario: Usuario de inducción con quiz pendiente
- **WHEN** un usuario nuevo matriculado por inducción abre `/dashboard`
- **THEN** ve la tarjeta del curso con la insignia de inducción y la tarea pendiente con su título y curso

### Requirement: El dashboard se arma solo con datos de lms
La web SHALL construir `/dashboard` sin ai-service ni MongoDB, que se retiran junto con la sección de recomendaciones.

#### Scenario: Dashboard sin IA
- **WHEN** un usuario abre `/dashboard` en ES o en EN
- **THEN** ve cursos, sesiones y tareas pendientes, sin sección «Recomendado para ti» ni llamadas a ai-service

