## ADDED Requirements

### Requirement: Sync servido por lms-service
lms-service SHALL exponer `POST /sync/batch` y `GET /sync/status` con los mismos status y cuerpos que sync-service,
en su puerto y en el puerto publicado 4005, aceptando lotes de hasta 1 MB.

#### Scenario: El APK instalado sigue sincronizando
- **WHEN** el APK envía un lote a `:4005/sync/batch` con un JWT válido
- **THEN** recibe la misma respuesta que antes de la fusión (fixtures de UC9a)

#### Scenario: Fallo de la base en status
- **WHEN** la BD falla en `GET /sync/status`
- **THEN** la respuesta es 500 `{message}` y el proceso sigue vivo
