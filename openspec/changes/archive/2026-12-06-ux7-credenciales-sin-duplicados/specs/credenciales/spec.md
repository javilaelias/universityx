## ADDED Requirements

### Requirement: Una credencial por usuario y curso
El sistema SHALL emitir como máximo una credencial (`user_badges`) por usuario y curso, y como máximo un
`badges` por curso, aun con reclamos simultáneos.

#### Scenario: Dos reclamos simultáneos
- **WHEN** el mismo usuario reclama a la vez la credencial de un curso completado dos veces
- **THEN** una respuesta es 201, la otra 409 "Credencial ya emitida", y existe una sola fila en `user_badges`

#### Scenario: Migración sobre datos con duplicados
- **WHEN** se aplica la 011 (una o más veces) a una BD con `badges` y `user_badges` duplicados por curso
- **THEN** queda un `badges` por curso (el más antiguo), se conserva la credencial más antigua de cada
  usuario+curso y existe el índice único parcial `badges(course_id)`
