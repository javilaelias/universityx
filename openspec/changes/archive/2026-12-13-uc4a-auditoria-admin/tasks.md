## 1. Implementación
- [x] 1.1 Migración 012
- [x] 1.2 auth-service: escritura transaccional y `GET /admin/audit` + Vitest
- [x] 1.3 Web: proxy (con IP), pestaña Auditoría, i18n ES/EN, E2E smoke
- [x] 1.4 `docs/06-despliegue.md`
## 2. Verificación
- [x] 2.1 Vitest, `tsc`, migración y smoke en pila aislada, code-review high, seguridad, juvinqa
## Cierre

Puerta de salida: `/code-review high`, 2 hallazgos (corregido: aplicar 012 antes de desplegar, en docs y PENDIENTES; descartado: IP falseable sin reverse proxy, documentado). Seguridad (skill security-review): sin hallazgos. juvinqa: APROBADO tras 1 rechazo (contraseña ficticia literal en test). UI manejada en pila aislada: `/admin` → Auditoría tras alta y desactivación; se vieron las dos filas en ES/claro y EN/oscuro con reduce-motion.
