## ADDED Requirements

### Requirement: El dashboard se arma solo con datos de lms
La web SHALL construir `/dashboard` sin ai-service ni MongoDB, que se retiran junto con la sección de recomendaciones.

#### Scenario: Dashboard sin IA
- **WHEN** un usuario abre `/dashboard` en ES o en EN
- **THEN** ve cursos, sesiones y tareas pendientes, sin sección «Recomendado para ti» ni llamadas a ai-service
