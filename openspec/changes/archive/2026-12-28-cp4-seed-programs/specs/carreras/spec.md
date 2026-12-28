## ADDED Requirements

### Requirement: Carga idempotente del plan piloto
El LMS SHALL tener un comando `seed:programs` que carga `infra/seeds/plan-piloto.json` en una sola transacción,
idempotente por `slug`, sin modificar cursos existentes y publicando carreras solo con `--publish`.

#### Scenario: Corrido dos veces
- **WHEN** se corre `seed:programs` dos veces sobre la misma BD
- **THEN** quedan 3 carreras, 111 cursos del plan y una fila de malla por curso de cada carrera, sin duplicados

#### Scenario: Plan inválido
- **WHEN** `validatePlan` devuelve errores
- **THEN** el comando aborta sin escribir en la BD

#### Scenario: Curso ya importado
- **WHEN** un curso del plan ya existe (con o sin módulos, publicado o no)
- **THEN** el seed no cambia su título, estado ni contenido

#### Scenario: Publicar
- **WHEN** se corre con `--publish`
- **THEN** las 3 carreras quedan `is_published = true` y aparecen en `GET /api/programs`; los cursos siguen en borrador
