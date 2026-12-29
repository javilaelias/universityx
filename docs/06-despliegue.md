# 06 — Despliegue en un VPS (staging / piloto)

Despliegue reproducible con `docker-compose.yml` + `docker-compose.staging.yml` e imágenes pre-construidas
en GHCR (las publica `.github/workflows/cd.yml` en cada push a `main`). Los secretos viven **solo** en el
`.env` del servidor: nunca en el repo, nunca en `services/*/.env` (esos son solo para desarrollo).

## Qué cambia el override de staging

- Sin `env_file` por servicio: todas las variables salen del `.env` raíz del VPS.
- Secretos obligatorios con `${VAR:?}`: si falta uno, `docker compose` falla **antes** de arrancar, en vez de
  usar las contraseñas de desarrollo que trae `docker-compose.yml`.
- `NODE_ENV=production` en los microservicios.
- PostgreSQL y Redis **no** publican puertos (solo red interna `${UX_PREFIX:-ux}_network`). Los servicios
  se hablan por nombre de servicio (`postgres`, `redis`, `auth-service`, `lms-service`…), no
  por nombre de contenedor: el compose no fija `container_name`.
- La web (`3000`) y los microservicios (`4001`–`4008`) escuchan solo en `127.0.0.1`: se llega a ellos por el
  reverse proxy del mismo VPS. (Docker publica puertos saltándose UFW, así que el firewall solo no alcanza.)
- pgAdmin arranca solo con `--profile tools` y escucha solo en `127.0.0.1`.

## 1. Requisitos del VPS

- Linux x86_64 con 4 GB de RAM o más (media-service transcodifica con FFmpeg) y 40 GB de disco.
- Docker Engine con el plugin Compose v2.24+ (soporta `!reset`/`!override`).
- Dominio apuntando al VPS y un reverse proxy con TLS (Caddy, Nginx o Traefik) delante de la web
  (`3000`), auth (`4001`) y media (`4008`).
- Firewall: abrir solo `22`, `80` y `443`. El proxy publica la web, auth y media (y lo que la app Android
  consuma) hacia `127.0.0.1:<puerto>`.

## 2. Código y acceso a imágenes

```bash
sudo mkdir -p /opt/universidadx && sudo chown "$USER" /opt/universidadx
git clone <url-del-repo> /opt/universidadx && cd /opt/universidadx
# Si las imágenes de GHCR son privadas: token con permiso read:packages
echo "<token>" | docker login ghcr.io -u <usuario> --password-stdin
```

## 3. Variables de entorno (`.env`)

```bash
cp .env.example .env && chmod 600 .env
openssl rand -base64 48   # una vez por cada secreto
```

Completar en `.env`, con valores distintos entre sí:

- `POSTGRES_PASSWORD`, `REDIS_PASSWORD`.
- `JWT_SECRET`, `JWT_REFRESH_SECRET`, `NEXTAUTH_SECRET` (mínimo 32 caracteres).
- `INTERNAL_SERVICE_TOKEN` (`openssl rand -hex 32`): token que auth (reset de contraseña) y credentials (certificado emitido) mandan a `/notifications/trigger` (módulo de lms-service).
- `NEXTAUTH_URL` (`https://<dominio>`), `AUTH_EXTERNAL_URL` y `MEDIA_EXTERNAL_URL` (URLs públicas vía proxy).
- `REGISTRY` (`ghcr.io/<owner>`) e `IMAGE_TAG` (`latest` o el SHA de un commit).
- Email real: `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM` (con `SMTP_HOST=console` no se envía).
- Si se usan los paneles: `PGADMIN_EMAIL`, `PGADMIN_PASSWORD`.

Validar sin arrancar nada (debe terminar sin error):

```bash
docker compose -f docker-compose.yml -f docker-compose.staging.yml config --quiet
```

## 4. Arranque

```bash
alias dcs='docker compose -f docker-compose.yml -f docker-compose.staging.yml'
dcs pull
dcs up -d --no-build
dcs ps            # todos "healthy"
```

En el primer arranque PostgreSQL ejecuta `infra/migrations/` (esquema + datos de prueba).

> **Antes de abrir el acceso:** las migraciones `004-seed-data.sql` y `005-mock-data.sql` crean usuarios de
> prueba (`admin@universidadx.com`, `instructor@universidadx.com`, alumnos de ejemplo) con contraseñas
> conocidas. Cambiarles la contraseña o desactivarlos (`is_active = false`) antes de dar la URL a la academia.

Paneles de administración (solo por túnel SSH): `dcs --profile tools up -d pgadmin` y luego
`ssh -L 5050:127.0.0.1:5050 <vps>`.

## 5. Verificación

- `dcs ps` sin servicios `unhealthy`; `curl -fsS http://127.0.0.1:4001/health`.
- Abrir `https://<dominio>`, iniciar sesión y abrir un curso.
- `dcs logs --tail 50 lms-service` al disparar un email.

## 6. Actualizar y volver atrás

**notification-service pasó a lms-service (ADR-001).** Una vez, en cada máquina que ya lo tenía corriendo, antes
de levantar la versión nueva: `COMPOSE_REMOVE_ORPHANS=true` en el `.env` raíz (o `docker rm -f
universidadx-notification-service-1`; no toca volúmenes). `run.bat`, `CERO` y `START.bat` ya pasan
`--remove-orphans`. Si no, el contenedor viejo sigue ocupando el 4003 y consumiendo la cola. Las variables
`SMTP_*` y `FCM_CREDENTIALS_FILE` de desarrollo van ahora en `services/lms-service/.env`.

**helpdesk-service también pasó a lms-service (ADR-001).** Misma limpieza de huérfanos (`universidadx-helpdesk-service-1`
ocupa el 4004). No suma variables: `/api/tickets*` sigue en el 4004 (`HELPDESK_PORT`), ahora publicado por lms.

**sync-service también pasó a lms-service (ADR-001).** Misma limpieza (`universidadx-sync-service-1` ocupa el
4005). No suma variables: `/sync/*` sigue en el 4005 (`SYNC_PORT`), ahora publicado por lms.

```bash
git pull
IMAGE_TAG=<sha-nuevo> dcs pull && IMAGE_TAG=<sha-nuevo> dcs up -d --no-build --remove-orphans
```

Rollback: el mismo comando con el `IMAGE_TAG` anterior (fijarlo en `.env` para que sobreviva reinicios).
**Nunca** `docker compose down -v`: borra los volúmenes (todos los datos). Las migraciones no se revierten
solas: respaldar antes de actualizar.

**Migraciones nuevas en una BD existente.** `infra/migrations/*.sql` solo corre en el primer arranque
(volumen vacío). Las que lleguen después se aplican a mano; son idempotentes:

```bash
dcs exec -T postgres sh -c 'psql -v ON_ERROR_STOP=1 -U "$POSTGRES_USER" -d "$POSTGRES_DB"'   < infra/migrations/008-password-reset.sql
```

**Push FCM (009).** Aplicar `infra/migrations/009-device-tokens.sql` como arriba. El push es opcional: sin
`FCM_CREDENTIALS_FILE` lms-service solo guarda la notificación in-app y manda el email. Para
activarlo: en la consola de Firebase, cuenta de servicio → generar clave privada (JSON); dejarla en el VPS
fuera del repo (permisos `600`), montarla en el contenedor con un override de Compose
(`volumes: ["/ruta/fcm.json:/run/secrets/fcm.json:ro"]` en `lms-service`) y poner
`FCM_CREDENTIALS_FILE=/run/secrets/fcm.json` en `.env`. La app Android necesita el `google-services.json`
del mismo proyecto Firebase en `android/app/` al compilar (no se versiona); sin él compila sin push.
Los tokens se registran con `POST /notifications/devices` (JWT); los que FCM reporta como caducados se borran solos al enviar.

**Recuperar contraseña (008).** `POST /auth/forgot-password` arma el enlace con `WEB_BASE_URL` (obligatoria
en production; staging usa `NEXTAUTH_URL`) y lo manda por lms-service (`/notifications/trigger`). Si lms-service está
caído, el correo se pierde (queda solo un error en el log de auth): el usuario lo vuelve a pedir. Tras el
reset se revocan los refresh tokens; un access token ya emitido sigue válido hasta 15 min (riesgo aceptado).

## 7. Respaldos y restauración

`scripts/backup.sh` respalda PostgreSQL (`pg_dump -Fc`) en `backups/` (ignorada por git, permisos `600`) y borra
los de más de `BACKUP_RETENTION_DAYS` días (default 7). Usa las credenciales del contenedor: el `.env` no se
exporta ni queda en el crontab. Si el volcado falla, sale con código 1 y no rota. Los `ux-mongo-*.archive.gz` de
instalaciones que usaron el perfil `ia` (retirado) ya no se rotan: conservarlos o borrarlos a mano.

```bash
export COMPOSE_FILE=docker-compose.yml:docker-compose.staging.yml   # en staging
scripts/backup.sh          # → backups/ux-pg-<sello>.dump
```

Programarlo (diario a las 03:00, `crontab -e` del usuario que corre Docker):

```cron
0 3 * * * cd /opt/universidadx && COMPOSE_FILE=docker-compose.yml:docker-compose.staging.yml BACKUP_RETENTION_DAYS=14 scripts/backup.sh >> "$HOME/ux-backup.log" 2>&1
```

Restaurar (**destructivo**: reemplaza las tablas respaldadas; lo creado después del respaldo y que no estaba en
él queda). Con la app sin tráfico:

```bash
scripts/restore.sh                         # lista los últimos respaldos
scripts/restore.sh 2026-10-21_030000       # pide escribir RESTAURAR (o agregar --yes)
dcs restart auth-service lms-service       # y el resto de servicios que tengan conexiones abiertas
```

Probado en local (2026-10-21) con una pila descartable: datos sembrados → backup → tablas borradas → restore →
datos recuperados; restore repetido sin errores; rotación de un archivo de 10 días. Para probar sobre
`docker-compose.yml` con otro nombre de proyecto, cambiar **también** `UX_PREFIX`: los volúmenes se llaman
`${UX_PREFIX:-ux}_…` y con el default serían los de trabajo (`ux_postgres_data`…).

**Pila aislada (clon limpio / prueba).** Sin `container_name` y con volúmenes, red y puertos por variable, una
segunda pila no toca la de trabajo. Con la de trabajo detenida (`docker compose stop`, nunca `down -v`), en el
clon:

```bash
export COMPOSE_PROJECT_NAME=uxcero UX_PREFIX=uxcero WEB_PORT=3390 POSTGRES_PORT=55432 REDIS_PORT=56379 \
       AUTH_PORT=4101 LMS_PORT=4102 NOTIFICATION_PORT=4103 HELPDESK_PORT=4104 SYNC_PORT=4105 \
       CREDENTIALS_PORT=4107 MEDIA_PORT=4108
bash e2e/ci-env.sh            # .env de servicios descartables (no pisa existentes; origen = WEB_PORT)
./CERO.sh                     # BD vacía: esquema base + migraciones 002–015
(cd e2e && E2E_BASE_URL=http://localhost:3390 \
  E2E_DATABASE_URL=postgresql://ux_admin:ux_dev_pass_2024@localhost:55432/universidadx npx playwright test)
./CERO.sh --reset --yes       # down -v solo de uxcero
```

Correr la receta en una shell aparte (las variables exportadas siguen vigentes y apuntarían `docker compose` a
`uxcero`). `--yes` es solo para pilas descartables. `CERO.* --reset` resuelve el volumen de Postgres con `docker compose config` y se niega a borrar
`ux_postgres_data` salvo que el usuario teclee su nombre en una terminal interactiva; `--yes` no vale para él.

Fuera de los scripts: copiar `backups/` fuera del VPS (p. ej. `rclone copy` o `rsync` a otro host) y respaldar el
volumen de videos procesados `ux_media_data` (`docker run --rm -v ux_media_data:/d -v "$PWD/backups":/b alpine
tar czf /b/media-$(date +%F).tgz -C /d .`).

**Seguridad de la cuenta y la sesión.**
- Contraseñas nuevas (registro y reset): 10–128 caracteres, al menos una letra y un número, fuera de una lista
  de comunes y sin la parte local del email. Las contraseñas ya guardadas siguen sirviendo para entrar.
- Bloqueo temporal: 5 logins fallidos para un email en 15 min lo bloquean 15 min (429, exista o no la cuenta).
  Un login correcto o un reset de contraseña lo levantan. Un tercero que conoce el email puede bloquearlo
  15 min (riesgo aceptado). Para desbloquear a mano: `redis-cli DEL loginfail:<sha256 del email>`.
- Rate limit por IP real: la web reenvía a auth-service la IP que anotó el reverse proxy (`X-Forwarded-For`).
- Sesión web: el access JWT (15 min) se renueva solo antes de vencer con `/auth/refresh` (rotación); si el
  refresh venció o se revocó, la web cierra la sesión. El refresh token no llega al navegador.
- En production auth-service no arranca sin `JWT_REFRESH_SECRET` distinto de `JWT_SECRET` ni con `*` en
  `ALLOWED_ORIGINS`; la web no usa un `NEXTAUTH_SECRET` por defecto. Los JWT se firman y verifican solo con HS256.
- Cookies: con `NEXTAUTH_URL` en `https://…` NextAuth las emite `Secure` con prefijo `__Secure-`; por eso
  el piloto se sirve por https (sección 3).
- Headers de la web: `X-Content-Type-Options`, `X-Frame-Options: DENY`, `Referrer-Policy`,
  `Permissions-Policy`, CSP mínima (`frame-ancestors 'none'; base-uri 'self'; object-src 'none'`) y HSTS en
  production. Comprobar: `curl -sI https://<dominio>/login`.

## 8. Checklist de secretos

- [ ] `.env` existe solo en el servidor, con `chmod 600`; `git status` no lo muestra (está en `.gitignore`).
- [ ] Ningún secreto con el valor de `.env.example` (`CHANGE_ME…`) ni con los defaults de desarrollo.
- [ ] `JWT_SECRET`, `JWT_REFRESH_SECRET` y `NEXTAUTH_SECRET` distintos y de 32+ caracteres (auth-service no arranca si los dos JWT coinciden).
- [ ] `NEXTAUTH_URL` con `https://` (cookies `Secure`).
- [ ] Usuarios de prueba de la seed cambiados o desactivados.
- [ ] Bases de datos sin puertos publicados y servicios solo en `127.0.0.1` (`dcs ps`: ningún `0.0.0.0`).

## Nota sobre el CD

`cd.yml` no genera ningún `.env`: en el VPS manda el `.env` de `/opt/universidadx` (los secretos `STAGING_DB_*`,
`STAGING_REDIS_PASSWORD`, `STAGING_JWT_SECRET` y `STAGING_NEXTAUTH_SECRET` de GitHub ya no se usan).
El paso de deploy corre `git reset --hard origin/main`, que no toca el `.env`
porque está ignorado.

**Inducción automática (010).** Aplicar `infra/migrations/010-induction-courses.sql` como arriba (agrega
`courses.induction_since`). Luego, en `/admin` → Cursos, "Marcar inducción" en el curso de personal nuevo
(debe estar publicado). Solo los usuarios creados después de marcarlo se matriculan solos; los existentes no.

**Credenciales sin duplicados (011).** Aplicarla **antes** de actualizar credentials-service: la emisión nueva usa
el índice que crea y, sin él, todo reclamo responde 500. Respaldar primero (`scripts/backup.sh`; comprobar que el `.dump` existe y
no está vacío) y luego aplicar:

```bash
dcs exec -T postgres sh -c 'psql -v ON_ERROR_STOP=1 -U "$POSTGRES_USER" -d "$POSTGRES_DB"'   < infra/migrations/011-badges-unique-course.sql
```

Deja un `badges` por curso (el más antiguo) y una credencial por usuario y curso (la más antigua), y crea el índice
único `uq_badges_course_id` que usa la emisión. **Aviso:** los ids de las credenciales duplicadas que se borran dejan
de resolver en `/verify` (404); quien haya compartido ese enlace debe usar el de la credencial conservada. Es
idempotente: aplicarla otra vez no cambia nada.

**Revocación de sesiones (013).** auth-service aplica `013-token-version.sql` (solo agrega `users.token_version`) al
arrancar, así que no hay paso manual. Mientras auth no haya arrancado, lms, credentials y media responden 503 a las
peticiones con token. Desactivar o cambiar el rol de un usuario desde `/admin` corta su access token en ≤ 10 s y su
sesión web en ≤ 45 s. Un cambio hecho a mano por SQL solo corta si también se incrementa `token_version`.

**Carreras (014).** `014-programs.sql` es aditiva e idempotente (`programs`, `program_courses`,
`content_items.body_markdown`, `courses.source`). En una BD ya creada se aplica a mano, después de `scripts/backup.sh`:
`docker compose exec -T postgres psql -v ON_ERROR_STOP=1 -U ux_admin -d universidadx < infra/migrations/014-programs.sql`.

**Privacidad (015).** `015-privacy-consents.sql` crea `privacy_consents` (constancia de aceptación del aviso al
registrarse). Es idempotente y auth-service la aplica también al arrancar. Respaldar (`scripts/backup.sh`), aplicarla
como la 014 y **desplegar auth y web juntos**: el registro exige `acceptPrivacy` y `privacyVersion` y una web vieja
recibe 400. Reversa: revertir el código de ambos; la tabla queda (sin `DROP`) y no molesta.

**Auditoría admin (012).** Aplicarla **antes** de actualizar auth-service: cada alta o cambio de usuario desde
`/admin` escribe en `admin_audit_log` en la misma transacción y, sin la tabla, responde 500 y no cambia nada.
Respaldar primero (`scripts/backup.sh`) y luego:

```bash
dcs exec -T postgres sh -c 'psql -v ON_ERROR_STOP=1 -U "$POSTGRES_USER" -d "$POSTGRES_DB"'   < infra/migrations/012-admin-audit.sql
```

En la pila local, `docker compose` en lugar de `dcs`. Es idempotente y solo crea la tabla y su índice. La IP
registrada es la que anota el último proxy (`X-Forwarded-For`): quien llegue directo a los puertos de la web o
de auth-service puede falsearla, por eso en staging esos puertos escuchan solo en `127.0.0.1`.
