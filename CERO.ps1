# =============================================================================
#  CERO.ps1 — Universidad X | arranque completo (equivalente PowerShell de CERO.sh)
# =============================================================================
#
#  Uso:
#    .\CERO.ps1                 arranque normal (build de a un servicio, web al final; up -d + espera de BD)
#    .\CERO.ps1 -Status         estado de los contenedores
#    .\CERO.ps1 -Logs           logs en vivo
#    .\CERO.ps1 -Stop           detiene los servicios (docker compose stop: conserva contenedores y datos)
#    .\CERO.ps1 -Reset          borra contenedores Y VOLÚMENES de ESTE proyecto de compose (pide confirmación)
#    .\CERO.ps1 -Reset -Yes     igual, sin preguntar; solo si el volumen NO es el de trabajo (ux_postgres_data); solo pilas descartables
#    .\CERO.ps1 -WebOnly        arranque sin el paso de dependencias npm de la web
#
#  Aislable: COMPOSE_PROJECT_NAME y UX_PREFIX (nombre de volúmenes y red) + puertos por variable permiten una
#  pila paralela (clon limpio, prueba aislada). Ver docs/06-despliegue.md.
#  Guardia: -Reset resuelve el volumen de Postgres con `docker compose config`; si es ux_postgres_data (la BD de
#  trabajo) solo sigue si el usuario teclea su nombre en una consola interactiva. Nunca lo confirma un agente.
#
#  Gotchas:
#    - infra/init-db.sh debe estar en LF (.gitattributes lo fuerza).
#    - Las migraciones (infra/migrations) solo corren con el volumen de Postgres vacío.
#    - Un clon limpio no tiene services/*/.env: generarlos con `bash e2e/ci-env.sh` (valores descartables).
#  Este archivo va en UTF-8 con BOM (PowerShell 5.1 lee sin BOM como ANSI y rompe los acentos).
# =============================================================================

param(
    [switch]$Stop,
    [switch]$Reset,
    [switch]$Yes,
    [switch]$Status,
    [switch]$Logs,
    [switch]$WebOnly
)

Set-Location $PSScriptRoot
$ErrorActionPreference = "Continue"   # los nativos (docker) escriben progreso en stderr; se mira $LASTEXITCODE
$WorkVolume = "ux_postgres_data"

function Write-Header { Write-Host "`n$args" -ForegroundColor Cyan }
function Write-OK     { Write-Host "  [OK] $args" -ForegroundColor Green }
function Write-WARN   { Write-Host "  [!]  $args" -ForegroundColor Yellow }
function Write-ERR    { Write-Host "  [X]  $args" -ForegroundColor Red }

# Nombre real del volumen de Postgres según el compose resuelto (.env, UX_PREFIX, -p).
function Get-PgVolume {
    $lines = @(docker compose config 2>$null)
    $top = $false; $hit = $false
    foreach ($l in $lines) {
        if ($l -match '^volumes:') { $top = $true; continue }
        if ($top -and $l -match '^[^ ]') { $top = $false }
        if ($top -and $l -match '^  ux_postgres_data:') { $hit = $true; continue }
        if ($hit -and $l -match '^    name:\s*(\S+)') { return $Matches[1] }
    }
    return ""
}

function Get-EnvValue([string]$Name, [string]$Default) {
    $v = [Environment]::GetEnvironmentVariable($Name)
    if (-not $v -and (Test-Path ".env")) {
        $m = Select-String -Path ".env" -Pattern "^$Name=(.*)$" | Select-Object -First 1
        if ($m) { $v = ($m.Matches[0].Groups[1].Value -replace '"', '').Split(' ')[0] }
    }
    if ($v) { return $v } else { return $Default }
}

if ($Status) { docker compose ps; exit 0 }
if ($Logs)   { docker compose logs --tail=50 --follow; exit 0 }
if ($Stop) {
    docker compose stop
    Write-OK "Servicios detenidos (datos conservados)."
    exit 0
}
if ($Reset) {
    $vol = Get-PgVolume
    if (-not $vol) { Write-ERR "No se pudo resolver el volumen de Postgres (docker compose config)."; exit 1 }
    if ($vol -eq $WorkVolume) {
        Write-WARN "El volumen resuelto es ${WorkVolume}: la BD DE TRABAJO. Se borrarían todos sus datos."
        if (-not [Environment]::UserInteractive -or [Console]::IsInputRedirected) {
            Write-ERR "Sin consola interactiva no se borra la BD de trabajo. Cancelado."; exit 1
        }
        $confirm = Read-Host "  Escribe $WorkVolume para confirmar"
        if ($confirm -ne $WorkVolume) { Write-Host "  Cancelado."; exit 1 }
    } elseif (-not $Yes) {
        Write-WARN "Se eliminarán los contenedores y volúmenes del proyecto (Postgres: $vol)."
        $confirm = Read-Host "  Escribe RESET para confirmar"
        if ($confirm -ne "RESET") { Write-Host "  Cancelado."; exit 0 }
    }
    docker compose --profile ia --profile tools down -v --remove-orphans
    Write-OK "Reset completo ($vol). Ejecuta .\CERO.ps1 para arrancar de cero."
    exit 0
}

Write-Header "1/4  Prerrequisitos"
if (-not (Get-Command docker -ErrorAction SilentlyContinue)) {
    Write-ERR "Docker no encontrado. Instala Docker Desktop."; exit 1
}
docker info *> $null
if ($LASTEXITCODE -ne 0) { Write-ERR "El daemon de Docker no está corriendo."; exit 1 }
Write-OK (docker --version)
if (Get-Command node -ErrorAction SilentlyContinue) { Write-OK "Node $(node --version)" }
else { Write-WARN "Node.js no encontrado (solo afecta al dev local de la web)." }
if (Test-Path ".env") { Write-OK ".env presente" }
else { Write-WARN ".env no encontrado: se usan los defaults de docker-compose.yml (copy .env.example .env)" }
if (-not (Test-Path ".\services\auth-service\.env")) {
    Write-ERR "Faltan services/*/.env (clon limpio): bash e2e/ci-env.sh"; exit 1
}

Write-Header "2/4  Infraestructura Docker (build de a un servicio, web al final y solo)"
# Sin perfiles: 10 servicios. IA (ai, mongo) y pgAdmin: COMPOSE_PROFILES=ia,tools en .env.
$env:COMPOSE_PARALLEL_LIMIT = "1"
foreach ($svc in "auth-service","lms-service","notification-service","helpdesk-service","sync-service","credentials-service","media-service","web") {
    docker compose build $svc
    if ($LASTEXITCODE -ne 0) { Write-ERR "Falló el build de $svc."; exit 1 }
}
docker compose up -d
if ($LASTEXITCODE -ne 0) { Write-ERR "Error al iniciar Docker Compose (docker compose logs)."; exit 1 }

Write-Header "3/4  Esperando PostgreSQL"
$waited = 0
while ((docker compose ps --format '{{.Health}}' postgres 2>$null) -ne "healthy") {
    Start-Sleep -Seconds 3; $waited += 3
    if ($waited -ge 240) { Write-ERR "PostgreSQL no respondió en 240 s (docker compose logs postgres)."; exit 1 }
}
Write-OK "PostgreSQL saludable (${waited}s, volumen $(Get-PgVolume))"

Write-Header "4/4  Dependencias de la web (dev local)"
if (-not $WebOnly -and (Test-Path ".\web\package.json") -and -not (Test-Path ".\web\node_modules") -and (Get-Command npm -ErrorAction SilentlyContinue)) {
    Push-Location .\web
    npm install --silent
    Pop-Location
    Write-OK "npm install de web/"
} else {
    Write-OK "Sin cambios"
}

$pgport  = Get-EnvValue "POSTGRES_PORT" "5432"
$webport = Get-EnvValue "WEB_PORT" "3300"
Write-Host ""
Write-Host "  Web         -> http://localhost:$webport"
Write-Host "  PostgreSQL  -> localhost:$pgport"
Write-Host "  pgAdmin     -> --profile tools   ·   Mongo-Express -> --profile ia (puertos PGADMIN_PORT / ME_PORT)"
Write-Host "  Detener: .\CERO.ps1 -Stop"
