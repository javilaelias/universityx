# Notas de versión — v1.0.0 (2026-12-06)

Propuesta A, «una v1.0 que cumple de verdad»: la v1.0 «Piloto vendible» (`docs/07-notas-v1.0.md`) más lo
que le faltaba para cumplir la base común. Ámbito comercial, white-label.

## Qué trae

- **Arranque liviano (UX1):** por defecto levanta 10 contenedores. IA (ai + MongoDB + mongo-express) va en
  el perfil `ia` y pgAdmin en `tools`. El build va de a un servicio, con `web` al final y solo. Sin ai, la
  web muestra las recomendaciones vacías.
- **Visor de contenido (UX2):** video HLS, documento o enlace en una pestaña nueva, y el botón «Marcar como
  visto». El alumno llega al 100 % y al certificado desde la UI.
- **i18n completa (UX3–UX4):** las 19 rutas en ES/EN, con ES por defecto. Las páginas públicas también
  tienen selector de idioma y tema.
- **Tema y movimiento (UX5):** el tema sigue al sistema hasta que el usuario lo cambia con el toggle.
  Las transiciones son sobrias y, con reduce-motion, se anulan.
- **Seguridad (UX6–UX7):** los 8 servicios aceptan solo JWT HS256. `/notifications/trigger` exige
  `INTERNAL_SERVICE_TOKEN`. La migración `011` deja un badge por curso, y la emisión con `ON CONFLICT`
  no duplica credenciales.
- **Tests (UX8):** Vitest en helpdesk y sync. El CI corre los 7 servicios Node.
- **Compose aislable (UX9):** sin `container_name`. Las URLs van por nombre de servicio, y los
  volúmenes, la red y los puertos se configuran con variables (`UX_PREFIX`, `*_PORT`). `CERO.* --reset`
  se niega a borrar `ux_postgres_data` sin una confirmación escrita a mano.
- **Cierre (UX10):**
  - lms `GET /courses/:id` lee el JWT opcional (`enrolled` correcto al recargar).
  - La página «Editar curso» del instructor ya no se rompe al abrirse: el BFF responde `{ course }`.
  - La E2E nueva `smoke-rutas` recorre las 19 rutas en ES/EN × claro/oscuro con reduce-motion.
  - `.env.example` documenta las variables opcionales de la pila aislada.

## Actualizar desde v1.0

1. Copiar `INTERNAL_SERVICE_TOKEN` al `.env` (`openssl rand -hex 32`); staging no arranca sin él.
2. En una BD existente, aplicar a mano `infra/migrations/010-induction-courses.sql` y `011-badges-unique-course.sql` (comandos en
   `docs/06-despliegue.md`), después de respaldar con `scripts/backup.sh`. En una BD vacía corren solas.
3. Contenedores viejos `ux_*` (con `container_name`): `docker rm` y luego `docker compose up -d --build`.
   Los volúmenes `ux_*` se conservan.
4. Si el puerto de Postgres está ocupado por otro proyecto, cambiar `POSTGRES_PORT` en el `.env`.

## Verificación

- Clon limpio con la pila aislada `uxcero` (web 3390, PG 55432): `CERO.sh` rc=0, 10/10 healthy, esquema
  base + 002–011 (23 tablas, `uq_badges_course_id`, `courses.induction_since`).
- E2E Playwright sobre esa pila: 19/19.
- Vitest de lms: 33/33. `tsc --noEmit` de web: sin errores.
- `CERO.sh --reset --yes` borró solo los volúmenes `uxcero_*`; `ux_postgres_data` sigue intacto.

## Pendiente: Propuesta B

- Android: marca configurable, build verificado (no hay gradlew en el repo) y push FCM en un dispositivo real.
- Emails desde lms y credentials (matrícula, certificado emitido) vía `/notifications/trigger`.
- Auditoría de acciones admin y revocar el access JWT al desactivar un usuario.
- `navigateFallback: '/offline'` de la PWA, que el SW no precachea.
- `cd.yml`: no copia `.env.staging` al VPS.
- SSO SAML/OIDC real (hoy stub).
- Despliegue de la instancia de inducción y videos de cursoapp.
- Quitar MongoDB (solo lo usa ai).
