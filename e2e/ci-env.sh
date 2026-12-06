#!/usr/bin/env bash
# Genera los .env de servicios con valores descartables (nada sale de secrets): E2E en CI y clon limpio (CERO).
# DATABASE_URL / REDIS_URL / MONGO_URL los fija docker-compose.yml (por nombre de servicio); aquí va el resto.
# Parámetros por entorno: WEB_PORT (origen http://localhost:$WEB_PORT, default 3000), E2E_ORIGIN (origen completo),
# MEDIA_PORT (URL externa de media, default 4008).
# No pisa un services/*/.env existente (pueden ser los de trabajo): con --force los reescribe.
set -euo pipefail
cd "$(dirname "$0")/.."

if [ "${1:-}" != "--force" ]; then
  existentes=$(ls services/*/.env 2>/dev/null || true)
  if [ -n "$existentes" ]; then
    echo "[ci-env] ya existen .env de servicios; no se tocan (usa --force para reescribirlos):" >&2
    echo "$existentes" >&2
    exit 1
  fi
fi

ORIGIN="${E2E_ORIGIN:-http://localhost:${WEB_PORT:-3000}}"
MEDIA_URL="http://localhost:${MEDIA_PORT:-4008}"
JWT_SECRET="e2e-$(openssl rand -hex 32)"
JWT_REFRESH_SECRET="e2e-$(openssl rand -hex 32)"
INTERNAL="INTERNAL_SERVICE_TOKEN=e2e-$(openssl rand -hex 32)"

write() { # servicio puerto líneas extra...
  local svc=$1 port=$2; shift 2
  { echo "NODE_ENV=development"; echo "PORT=$port"; echo "JWT_SECRET=$JWT_SECRET"; printf '%s\n' "$@"; } \
    > "services/$svc/.env"
}

write auth-service         4001 "JWT_EXPIRES_IN=15m" "JWT_REFRESH_SECRET=$JWT_REFRESH_SECRET" \
                                "JWT_REFRESH_EXPIRES_IN=7d" "ALLOWED_ORIGINS=$ORIGIN" "$INTERNAL"
write lms-service          4002 "ALLOWED_ORIGINS=$ORIGIN" "CDN_BASE_URL=$MEDIA_URL" "CACHE_TTL_SEC=60"
write notification-service 4003 "SMTP_HOST=console" "SMTP_FROM=e2e@localhost" "$INTERNAL"
write helpdesk-service     4004 "NOTIFICATION_SERVICE_URL=http://notification-service:4003" "$INTERNAL"
write sync-service         4005
write ai-service           4006
write credentials-service  4007 "ISSUER_URL=$ORIGIN"
write media-service        4008 "ALLOWED_ORIGINS=$ORIGIN" "MEDIA_STORAGE_PATH=/data/media" \
                                "MEDIA_EXTERNAL_URL=$MEDIA_URL" "MAX_UPLOAD_MB=50"
echo "[ci-env] .env de servicios generados (origen $ORIGIN)"
