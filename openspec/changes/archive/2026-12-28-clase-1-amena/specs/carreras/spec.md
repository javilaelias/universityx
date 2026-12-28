## ADDED Requirements

### Requirement: Figuras de clase

Una clase revisada SHALL poder citar figuras SVG propias guardadas en `figuras/` junto a la clase, con texto
alternativo y sin contenido activo.

#### Scenario: Figura citada válida

- **WHEN** el texto de una clase cita `![alt](figuras/x.svg)`
- **THEN** `figuras/x.svg` existe, el alt no está vacío y el SVG no trae `<script>`, atributos `on*` ni enlaces externos

#### Scenario: Figura inexistente

- **WHEN** una clase cita una figura que no existe o sin texto alternativo
- **THEN** la prueba de semillas falla
