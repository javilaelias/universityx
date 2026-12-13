# pwa-offline

## Requirements

### Requirement: Página sin conexión
La PWA SHALL precachear `/offline` y mostrarla, en ES o EN según la preferencia guardada, solo cuando una
navegación falla por falta de red.

#### Scenario: Navegación sin red
- **WHEN** el service worker está activo y se navega sin red
- **THEN** se muestra la página sin conexión

#### Scenario: Navegación con red
- **WHEN** hay red
- **THEN** cada ruta sirve su propio contenido
