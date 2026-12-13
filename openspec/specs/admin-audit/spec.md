# admin-audit Specification

## Purpose
TBD - created by archiving change uc4a-auditoria-admin. Update Purpose after archive.
## Requirements
### Requirement: Rastro de acciones de administración
auth-service SHALL registrar actor, acción (`user.create`, `user.role_change`, `user.activate`, `user.deactivate`), objetivo, estado antes y después, IP y fecha, en la misma transacción que el cambio, sin guardar contraseñas ni hashes.

#### Scenario: Cambio de rol y desactivación a la vez
- **WHEN** un admin cambia rol y estado en un PATCH
- **THEN** quedan dos filas

#### Scenario: Falla la escritura del rastro
- **WHEN** la inserción en `admin_audit_log` falla
- **THEN** el cambio se revierte y la respuesta es 500

### Requirement: Consulta del rastro solo por admin
`GET /auth/admin/audit` SHALL responder paginado (máx. 50) solo a admin.

#### Scenario: No admin
- **WHEN** un student, instructor o support lo pide
- **THEN** recibe 403

