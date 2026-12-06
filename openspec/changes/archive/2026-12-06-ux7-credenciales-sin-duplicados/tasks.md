- [x] 1. Migración `011-badges-unique-course.sql` (pasos 1–5, transacción, idempotente)
- [x] 2. Emisión con `ON CONFLICT` en los dos INSERT; 409 si `user_badges` no inserta; tests mock actualizados
- [x] 3. Test con Postgres real: dos reclamos simultáneos → una credencial; 011 dos veces sobre duplicados de prueba
- [x] 4. `docs/06-despliegue.md`: comando de la 011 y aviso de `/verify`
- [x] 5. BD de trabajo: `scripts/backup.sh`, `.dump` no vacío, contar duplicados, aplicar 011
- [x] 6. Puerta de salida (`/code-review high` + `/security-review`) + juvinqa

## Cierre
Puerta de salida: /code-review high + /security-review (2026-12-06, UX7). code-review: 4 hallazgos; corregidos 3 (docs: aplicar 011 antes de actualizar credentials-service; 011 documenta que se descartan metadatos de badges duplicados; guarda `rows[0]?.id` en el SELECT de respaldo), descartado 1 (test pg no corre en CI: no hay Postgres de servicio en CI, fuera de alcance). security-review: sin hallazgos. juvinqa APROBADO (Nivel 1, sin UI). Verificado: vitest credentials 23 + 2 pg contra Postgres real descartable (011 dos veces sobre duplicados; 4 reclamos simultáneos → [201,409,409,409], 1 credencial; el código viejo da 500); tsc 0. BD de trabajo: respaldo backups/ux-pg-2026-12-06_021813.dump (73303 B); había 6 badges (5 duplicados del mismo curso) y 0 credenciales duplicadas; 011 aplicada dos veces rc=0 → 1 badge, 6 credenciales, índice creado. Sin UI.
