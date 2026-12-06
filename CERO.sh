#!/usr/bin/env bash
# CERO.sh — Universidad X | arranque completo (equivalente POSIX de CERO.ps1)
#
# Uso:
#   ./CERO.sh                 arranque normal (build de a un servicio, web al final; up -d + espera de BD)
#   ./CERO.sh --status        estado de los contenedores
#   ./CERO.sh --logs          logs en vivo
#   ./CERO.sh --stop          detiene los servicios (docker compose stop: conserva contenedores y datos)
#   ./CERO.sh --reset         borra contenedores Y VOLÚMENES de ESTE proyecto de compose (pide confirmación)
#   ./CERO.sh --reset --yes   igual, sin preguntar; solo si el volumen NO es el de trabajo (ux_postgres_data); solo pilas descartables
#
# Aislable: COMPOSE_PROJECT_NAME y UX_PREFIX (nombre de volúmenes y red) + puertos por variable permiten una
# pila paralela (clon limpio, prueba aislada). Ver docs/06-despliegue.md.
# Guardia: --reset resuelve el volumen de Postgres con `docker compose config`; si es ux_postgres_data (la BD de
# trabajo) solo sigue si el usuario teclea su nombre en una terminal interactiva. Nunca lo confirma un agente.
#
# Gotchas conocidos:
#   - infra/init-db.sh debe estar en LF (.gitattributes lo fuerza); un clon viejo en CRLF no aplica
#     las migraciones: re-checkout del archivo.
#   - Las migraciones (infra/migrations) solo corren con el volumen de Postgres vacío. En una BD
#     existente, aplicar las nuevas a mano (ver docs/07-notas-v1.0.md).
#   - Un clon limpio no tiene services/*/.env: generarlos con `bash e2e/ci-env.sh` (valores descartables).
set -euo pipefail
cd "$(dirname "$0")"

WORK_VOLUME=ux_postgres_data

ok()   { printf '  [OK] %s\n' "$*"; }
warn() { printf '  [!]  %s\n' "$*"; }
err()  { printf '  [X]  %s\n' "$*" >&2; }

# Nombre real del volumen de Postgres según el compose resuelto (.env, UX_PREFIX, -p).
pg_volume() {
  docker compose config 2>/dev/null | awk '
    /^volumes:/ { top = 1; next }
    top && /^[^ ]/ { top = 0 }
    top && /^  ux_postgres_data:/ { hit = 1; next }
    hit && /^    name:/ { print $2; exit }'
}

case "${1:-}" in
  --status) docker compose ps; exit 0 ;;
  --logs)   docker compose logs --tail=50 --follow; exit 0 ;;
  --stop)   docker compose stop; ok "Servicios detenidos (datos conservados)."; exit 0 ;;
  --reset)
    vol=$(pg_volume)
    [ -n "$vol" ] || { err "No se pudo resolver el volumen de Postgres (docker compose config)."; exit 1; }
    if [ "$vol" = "$WORK_VOLUME" ]; then
      warn "El volumen resuelto es $WORK_VOLUME: la BD DE TRABAJO. Se borrarían todos sus datos."
      [ -t 0 ] || { err "Sin terminal interactiva no se borra la BD de trabajo. Cancelado."; exit 1; }
      read -r -p "  Escribe $WORK_VOLUME para confirmar: " confirm
      [ "$confirm" = "$WORK_VOLUME" ] || { echo "  Cancelado."; exit 1; }
    elif [ "${2:-}" != "--yes" ]; then
      warn "Se eliminarán los contenedores y volúmenes del proyecto (Postgres: $vol)."
      read -r -p "  Escribe RESET para confirmar: " confirm
      [ "$confirm" = "RESET" ] || { echo "  Cancelado."; exit 0; }
    fi
    docker compose --profile ia --profile tools down -v --remove-orphans
    ok "Reset completo ($vol). Ejecuta ./CERO.sh para arrancar de cero."
    exit 0 ;;
  "") ;;
  *) err "Opción desconocida: $1"; exit 2 ;;
esac

echo "1/4  Prerrequisitos"
command -v docker >/dev/null || { err "Docker no encontrado."; exit 1; }
docker info >/dev/null 2>&1 || { err "El daemon de Docker no está corriendo."; exit 1; }
ok "Docker $(docker --version | awk '{print $3}' | tr -d ,)"
command -v node >/dev/null && ok "Node $(node --version)" || warn "Node.js no encontrado (solo afecta al dev local de la web)."
if [ -f .env ]; then ok ".env presente"; else warn ".env no encontrado: se usan los defaults de docker-compose.yml (cp .env.example .env)"; fi
ls services/auth-service/.env >/dev/null 2>&1 || { err "Faltan services/*/.env (clon limpio): bash e2e/ci-env.sh"; exit 1; }

echo "2/4  Infraestructura Docker (build de a un servicio, web al final y solo)"
# Sin perfiles: 10 servicios. IA (ai, mongo) y pgAdmin: COMPOSE_PROFILES=ia,tools en .env.
export COMPOSE_PARALLEL_LIMIT=1
for svc in auth-service lms-service notification-service helpdesk-service sync-service credentials-service media-service web; do
  docker compose build "$svc" || { err "Falló el build de $svc."; exit 1; }
done
docker compose up -d

echo "3/4  Esperando PostgreSQL"
waited=0
until [ "$(docker compose ps --format '{{.Health}}' postgres 2>/dev/null)" = "healthy" ]; do
  sleep 3; waited=$((waited + 3))
  [ "$waited" -ge 240 ] && { err "PostgreSQL no respondió en 240 s (docker compose logs postgres)."; exit 1; }
done
ok "PostgreSQL saludable (${waited}s, volumen $(pg_volume))"

echo "4/4  Dependencias de la web (dev local)"
if [ -z "${CERO_SKIP_WEB_DEPS:-}" ] && [ -f web/package.json ] && [ ! -d web/node_modules ] && command -v npm >/dev/null; then
  (cd web && npm install --silent) && ok "npm install de web/"
else
  ok "Sin cambios"
fi

envval() { printenv "$1" 2>/dev/null || grep -E "^$1=" .env 2>/dev/null | cut -d= -f2 | tr -d '"' | awk '{print $1}' || true; }
pgport=$(envval POSTGRES_PORT); webport=$(envval WEB_PORT)
echo
echo "  Web         → http://localhost:${webport:-3300}"
echo "  PostgreSQL  → localhost:${pgport:-5432}"
echo "  pgAdmin     → --profile tools   ·   Mongo-Express → --profile ia (puertos PGADMIN_PORT / ME_PORT)"
