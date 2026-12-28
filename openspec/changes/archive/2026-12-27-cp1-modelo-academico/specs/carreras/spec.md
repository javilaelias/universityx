## ADDED Requirements

### Requirement: Carreras con plan de estudios
El LMS SHALL representar carreras (`programs`) con ciclos, cursos por ciclo, créditos y área, y un
curso común SHALL poder pertenecer a varias carreras.

#### Scenario: Ver la malla de una carrera publicada
- **WHEN** un visitante pide `GET /api/programs/:slug` de una carrera publicada
- **THEN** recibe los ciclos 1..N con sus cursos, créditos, área y estado

#### Scenario: Estado de cada curso en la malla
- **WHEN** un curso del plan está publicado, tiene módulos sin publicar, o no tiene módulos
- **THEN** su estado es `available` (con `id`), `in_review` o `coming_soon` (sin `id`)

#### Scenario: Carrera no publicada
- **WHEN** se pide una carrera con `is_published=false`
- **THEN** la respuesta es 404

#### Scenario: Listado de carreras
- **WHEN** un visitante pide `GET /api/programs`
- **THEN** recibe solo las carreras publicadas con `total_credits`

#### Scenario: Lectura en markdown
- **WHEN** se pide `GET /api/courses/:id` de un curso con ítems que tienen `body_markdown`
- **THEN** cada ítem incluye `body_markdown`
