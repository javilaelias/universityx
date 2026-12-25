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

### Requirement: Curso importado de cursoapp en 16 semanas
El importador SHALL convertir los 10 pilares de cursoapp en un curso de 16 módulos (semana 1 sílabo, 2–7 y 9–12
pilares, 8 parcial, 13–15 proyecto, 16 final) y SHALL dejarlo sin publicar.

#### Scenario: Importación nueva
- **WHEN** se importa un tema en un `slug` sin módulos
- **THEN** el curso queda con 16 módulos y `is_published=false`

#### Scenario: Reimportación sin permiso
- **WHEN** el `slug` ya tiene módulos y no se pasó `--replace`
- **THEN** el importador aborta sin escribir nada

#### Scenario: cursoapp sin IA configurada
- **WHEN** `GET /api/health` de cursoapp responde `aiConfigured: false`
- **THEN** el importador aborta antes de generar y no escribe nada
