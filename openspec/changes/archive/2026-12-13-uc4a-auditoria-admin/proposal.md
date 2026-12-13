Riesgo: seguridad — registro de auditoría de acciones de administración y endpoint nuevo solo admin.

## Why
El panel admin crea usuarios, cambia roles y activa/desactiva cuentas sin dejar rastro.

## What Changes
- Migración `012-admin-audit.sql`: tabla `admin_audit_log` (actor, acción, objetivo, antes/después, IP, fecha). Sin FK: el rastro sobrevive al usuario.
- auth-service: cada alta y cada cambio efectivo escribe su fila en la misma transacción (si falla la auditoría, no hay cambio). Un PATCH sin cambio real no deja fila.
- `GET /auth/admin/audit?page&limit` (solo admin, paginado); proxy `/api/admin/audit`; el proxy admin reenvía la IP del cliente.
- Web: pestaña «Auditoría» en `/admin` (ES/EN, tema, sin movimiento nuevo).

Fuera de alcance: auditar acciones de lms/helpdesk, filtros, exportación, retención.
