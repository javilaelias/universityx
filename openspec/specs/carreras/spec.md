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

### Requirement: Figuras de clase

Una clase revisada SHALL poder citar figuras SVG propias guardadas en `figuras/` junto a la clase, con texto
alternativo y sin contenido activo.

#### Scenario: Figura citada válida

- **WHEN** el texto de una clase cita `![alt](figuras/x.svg)`
- **THEN** `figuras/x.svg` existe, el alt no está vacío y el SVG no trae `<script>`, atributos `on*` ni enlaces externos

#### Scenario: Figura inexistente

- **WHEN** una clase cita una figura que no existe o sin texto alternativo
- **THEN** la prueba de semillas falla

### Requirement: Malla de carreras en la web
La web SHALL listar las carreras publicadas en `/programs` y mostrar en `/programs/[slug]` la malla por ciclo con
curso, créditos, área y estado, en ES y EN y en tema claro y oscuro.

#### Scenario: Curso disponible enlazado
- **WHEN** un alumno abre la malla y un curso está `available`
- **THEN** el curso enlaza a `/courses/[id]`

#### Scenario: Curso en revisión o próximamente
- **WHEN** un curso está `in_review` o `coming_soon`
- **THEN** se muestra con su estado y sin enlace

#### Scenario: Carrera inexistente
- **WHEN** se abre `/programs/<slug>` de una carrera que no existe o no está publicada
- **THEN** la página muestra «Carrera no encontrada» con un enlace a `/programs`

### Requirement: Visor de texto markdown
El visor del curso SHALL mostrar el `body_markdown` de un ítem con `react-markdown`, sin interpretar HTML crudo.

#### Scenario: Ítem de lectura importado
- **WHEN** un alumno matriculado abre un ítem con `body_markdown`
- **THEN** ve el texto con formato (títulos, listas, imágenes http/https) y un `<script>` del texto se muestra como texto
