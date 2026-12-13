# sync-contract Specification

## Purpose
TBD - created by archiving change uc9a-contrato-sync. Update Purpose after archive.
## Requirements
### Requirement: Contrato de sincronización offline
El cliente Android SHALL enviar `POST /sync/batch` con `deviceId` y eventos en camelCase (`type`,
`idempotencyKey` UUID, `contentItemId`, `occurredAt`, y `isCompleted`/`progressSeconds`/`score` según el tipo)
del usuario con sesión, y SHALL marcar sincronizados solo los eventos `applied` o `skipped`.

#### Scenario: Un evento falla en el servidor
- **WHEN** la respuesta trae un resultado `error`
- **THEN** ese evento queda pendiente y los demás se marcan sincronizados

### Requirement: Avance del curso tras sincronizar
El sync-service SHALL recalcular `progress_pct` sobre todos los contenidos del curso del ítem sincronizado.

#### Scenario: Se completa uno de cuatro contenidos
- **WHEN** se sincroniza `content_complete` de un ítem de un curso de cuatro
- **THEN** la matrícula queda en 25 %

