## ADDED Requirements

### Requirement: Tests unitarios en los 7 servicios Node
Cada servicio Node (auth, lms, notification, helpdesk, sync, credentials, media) SHALL tener un script `test`
con Vitest y al menos 3 tests en verde, y la matriz `unit-tests` de CI SHALL ejecutarlos todos.

#### Scenario: helpdesk y sync con BD mockeada
- **WHEN** se corre `npm test` en `services/helpdesk-service` o `services/sync-service` sin PostgreSQL
- **THEN** los tests de health, auth y rutas principales pasan usando el `pool` mockeado

#### Scenario: CI corre los 7
- **WHEN** se ejecuta el workflow CI
- **THEN** el job `unit-tests` incluye los 7 servicios Node
