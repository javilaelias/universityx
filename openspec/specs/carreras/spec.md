# carreras Specification

## Purpose
TBD - created by archiving change malla-clases-piloto. Update Purpose after archive.
## Requirements
### Requirement: Clases definidas por el plan
El plan curricular SHALL definir las 10 clases de contenido de cada curso, y el contenido generado con cursoapp SHALL
usar esas clases en lugar de un temario propio.

#### Scenario: Plan válido
- **WHEN** se corre `node infra/seeds/plan-piloto.mjs`
- **THEN** termina con código 0 solo si cada curso tiene 10 clases distintas y cada carrera cubre los ciclos 1 a 10

#### Scenario: Contenido genérico
- **WHEN** cursoapp responde con su contenido de respaldo o sin IA configurada
- **THEN** la generación aborta y no se escribe ningún archivo

