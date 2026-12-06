Riesgo: mecánico — patrón de perfiles ya usado en staging, sin contrato de API.

# UX1 — compose liviano y build sin colgar (plan v1.0.0)

## Qué
- `ai-service`, `mongodb` y `mongo-express` pasan al perfil `ia`; `pgadmin` al perfil `tools`. Sin perfiles,
  `docker compose` levanta 10 servicios (con `--profile ia --profile tools`, 14).
- `web` deja de depender de `ai-service`. Las rutas BFF `api/recommendations/[userId]` y `api/dashboard/[userId]`
  llaman a ai con `AbortSignal.timeout` y, sin ai, devuelven recomendaciones vacías (mismo contrato).
- Build secuencial: un `docker compose build <svc>` por servicio y `web` al final y solo; el build de `web`
  acota la memoria de Node (`NODE_OPTIONS=--max-old-space-size`, arg `NODE_BUILD_MEMORY_MB`).
  `run.bat`, `CERO.ps1`, `CERO.sh`, README y CI usan el mismo orden.
- Staging se alinea: hereda los perfiles del compose base (ai/mongo/mongo-express en `ia`, pgadmin en `tools`).
- `scripts/backup.sh` respalda Postgres y omite MongoDB si no está levantado (sale con 0).

## Por qué
El host se satura con 14 contenedores y un build en paralelo (M1, PENDIENTES-USUARIO): la web no debe esperar
a un servicio opcional de IA.

## Fuera de alcance
Quitar MongoDB, `mem_limit` por servicio, Android, `cd.yml`. Contratos HTTP sin cambios.

## Reutilización
Perfiles de Compose (ya usados en `docker-compose.staging.yml`) y `AbortSignal.timeout` de la plataforma (Node 22).
Nada nuevo que generar.
