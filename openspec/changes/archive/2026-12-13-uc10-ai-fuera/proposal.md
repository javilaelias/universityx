Riesgo: novedoso — retira un servicio, su base de datos y una sección del dashboard.

## Por qué
ADR-001: ai-service, MongoDB y mongo-express salen (perfil `ia`, apagado por defecto).

## Qué cambia
- Export previo de `ux_mongo_data` a `backups/` (contenedor temporal `mongo:7` + `mongodump`). El volumen no se borra.
- Fuera de compose (base y staging), CI/CD, dependabot, scripts, `.env.example` y docs; `services/ai-service/`
  e `infra/mongo-init.js` borrados del árbol (quedan en git y en `pre-consolidacion`).
- Web: se retiran las llamadas IA del dashboard, la ruta `/api/recommendations/[userId]` (solo era proxy de la IA,
  sin consumidores) y la sección «Recomendado para ti»; «Tareas pendientes» pasa a ancho completo.
- `backup.sh`/`restore.sh` quedan solo con PostgreSQL.

No cambia: contrato HTTP de lms (sigue devolviendo `ai_recommendations: []`), puertos 4001–4008 restantes, BD.
