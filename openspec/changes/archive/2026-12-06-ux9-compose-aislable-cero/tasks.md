## Tareas
- [x] 1. docker-compose.yml: sin container_name, URLs por servicio, volúmenes/red/puertos por variable
- [x] 2. staging, pgadmin-servers.json, e2e/ci-env.sh (parametrizado), docs/06-despliegue.md
- [x] 3. CERO.sh y CERO.ps1 (compose ps, guardia de down -v, BOM) y run.bat
- [x] 4. Evidencia: config base y staging; conteo users/courses antes/después; clon limpio con CERO + E2E flujo crítico; down -v solo del proyecto aislado
- [x] 5. /code-review high, juvinqa, archivar

## Cierre
Puerta de salida: `/code-review high` → 3 nits; corregidos 2 (`--yes` solo para pilas descartables en CERO.*; receta de la doc en shell aparte), descartado 1 (ci-env.sh no pisa `.env` existentes: intencional). Además, en vivo: healthcheck de Postgres por TCP + `start_period: 180s` (daba healthy durante el init en BD vacía). Sin UI. juvinqa APROBADO.
Evidencia: config base y staging OK; guardia rc=1 sin TTY (sh y ps1); clon limpio `uxcero` (web 3390, PG 55432): CERO rc=0, 10/10 healthy, esquema base + 002–011; E2E 13/15 (2 fallos previos ajenos: lms `GET /courses/:id` sin JWT opcional → `enrolled` false; selector ambiguo «Create ticket»); `--reset --yes` borró solo `uxcero_*`. Trabajo: users 41 / courses 5 antes y después, volumen `ux_postgres_data`, 10/10 healthy (POSTGRES_PORT=5437 porque `noticias-postgres` ocupa 5436); `stop`.
