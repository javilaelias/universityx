Riesgo: novedoso — topología de despliegue y datos de la BD de trabajo.

## Por qué
El compose usa `container_name: ux_*`, volúmenes y red con `name:` fijo, puertos fijos y URLs internas por nombre
de contenedor. No se puede levantar una segunda pila (clon limpio, prueba aislada) sin pisar la de trabajo, y
`CERO.* --reset` podría borrar `ux_postgres_data`.

## Qué cambia
- `docker-compose.yml`: sin `container_name`; URLs internas por nombre de servicio (`postgres`, `redis`, `mongodb`,
  `auth-service`…); volúmenes y red con nombre `${UX_PREFIX:-ux}_…` (default = nombre actual, la BD de trabajo no
  cambia de volumen); puertos del host por variable con default igual al actual (`AUTH_PORT`…`CREDENTIALS_PORT`).
- `docker-compose.staging.yml`, `infra/pgadmin-servers.json`, `e2e/ci-env.sh`, `docs/06-despliegue.md`: nombre de
  servicio en vez de contenedor; staging usa las mismas variables de puerto.
- `e2e/ci-env.sh`: origen y puertos por variable (`WEB_PORT`, `MEDIA_PORT`); no pisa `.env` existentes sin `--force`.
- `CERO.sh` / `CERO.ps1`: esperan la BD con `docker compose ps`; `--reset` resuelve el volumen de Postgres con
  `docker compose config` y se niega si es `ux_postgres_data` salvo confirmación tecleada por el usuario;
  `--yes` solo vale para otro volumen. `--stop` pasa a `stop`. `CERO.ps1` se reescribe en UTF-8 con BOM sin
  mojibake. `run.bat` deja de filtrar por nombre de contenedor.
- No cambia: contratos HTTP, código de servicios (JWT_SECRET ya es obligatorio por zod en los 7 Node y no viene
  del compose base), Android, marca.

## Integración / reutilización
Solo se reusa Docker Compose (interpolación de variables, `config`, `ps`); nada nuevo que integrar.
