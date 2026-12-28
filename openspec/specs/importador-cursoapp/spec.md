# importador-cursoapp Specification

## Purpose
TBD - created by archiving change cp2-importador-cursoapp. Update Purpose after archive.
## Requirements
### Requirement: Importar un curso del plan en 16 semanas
El importador SHALL escribir un curso de `plan-piloto.json` como 16 módulos en una sola transacción, sin publicarlo.

#### Scenario: Curso nuevo
- **WHEN** se corre `import:cursoapp --slug <curso>` y el curso no tiene módulos
- **THEN** quedan 16 módulos en orden, quizzes con su opción correcta, `source='cursoapp'` e `is_published=false`

#### Scenario: Error a mitad
- **WHEN** falla una escritura dentro de la transacción
- **THEN** no queda nada escrito

#### Scenario: Curso ya importado
- **WHEN** el curso tiene módulos y no se pasa `--replace`
- **THEN** aborta sin escribir

#### Scenario: Reversa
- **WHEN** se corre `--remove --slug <curso>` sobre un curso importado sin progreso ni publicar
- **THEN** el curso queda sin módulos (`coming_soon`) y la fila del curso se conserva

#### Scenario: Progreso existente
- **WHEN** `--replace` o `--remove` encuentran progreso, descargas o intentos en el curso
- **THEN** aborta sin escribir

#### Scenario: cursoapp sin IA
- **WHEN** falta una clase y `GET /api/health` responde `aiConfigured: false`
- **THEN** aborta antes de generar

#### Scenario: Límite de cursoapp
- **WHEN** cursoapp responde 429 con `Retry-After`
- **THEN** espera ese tiempo y reintenta una vez

### Requirement: Figuras servidas con seguridad
Las figuras citadas SHALL servirse desde media-service como `image/svg+xml` con CSP restrictiva y sin rutas `figuras/` en `body_markdown`.

#### Scenario: Figura servida
- **WHEN** se pide `/media/figures/<hash>.svg`
- **THEN** responde `image/svg+xml`, `Content-Security-Policy: default-src 'none'; style-src 'unsafe-inline'` y `nosniff`

#### Scenario: Figura inválida
- **WHEN** una clase cita una figura inexistente, sin alt o con contenido fuera de la lista blanca
- **THEN** el importador aborta sin escribir

