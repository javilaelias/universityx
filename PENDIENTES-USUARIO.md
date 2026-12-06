# Pendientes del usuario — UniversidadX

- [ ] Recuperar contraseña (2026-10-21): en una BD ya creada, aplicar `infra/migrations/008-password-reset.sql` (comando en `docs/06-despliegue.md` §6) antes de usar "¿Olvidaste tu contraseña?".
- [ ] Smoke en navegador de `/forgot-password` → correo → `/reset-password` → `/login?reset=1`, en ES/EN y tema claro/oscuro.
- [ ] Smoke en navegador (endurecer-auth): registro con contraseña débil (mensajes ES/EN), 6 logins fallidos → aviso de bloqueo, sesión abierta > 15 min sigue llamando a la API (renovación), headers con `curl -sI`; tema claro/oscuro.

- [ ] `[manual]` (2026-12-04) Actualizar la copia `universityx` de la PC del cuarto: mismo repo, atrasada en `78491bb`, nada que rescatar → `git pull` tras el push del paso 0 y otra vez al cerrar v1.0.0.

- **Push FCM (ítem 10, 2026-10-22):** crear el proyecto Firebase y poner `android/app/google-services.json` (no se versiona); compilar la app Android (no hay gradlew en el repo) y probar el push en un dispositivo; en el VPS, montar el JSON de la cuenta de servicio, definir `FCM_CREDENTIALS_FILE` y aplicar la migración 009 (ver `docs/06-despliegue.md`).
- **run.bat (ítem 11, 2026-10-22):** con Docker Desktop descargado, hacer doble clic en `run.bat` y confirmar que abre http://localhost:3300 (el web pasó del 3000 al 3300 el 2026-10-26 porque el 3000 lo ocupa otro proyecto) con todo sano. En la prueba headless el host estaba saturado: los healthchecks no llegaban a arrancar y solo respondieron 4001, 4003, 4004, 4005, 4006, 4007 y 8082.
- **Inducción (v1.1 ítem 2, 2026-10-30):** aplicar `infra/migrations/010-induction-courses.sql` a la BD en uso (comando en `docs/06-despliegue.md`), marcar un curso publicado como inducción en `/admin`, registrar un usuario nuevo y ver que el dashboard lo muestra con la insignia (ES/EN, claro/oscuro). Docker no respondía en la prueba headless.

| # | Pendiente | Valor provisional con el que sigue la cola | Bloquea |
|---|---|---|---|
| 1 | [humano] crear %USERPROFILE%\.wslconfig con memory=8GB, wsl --shutdown, reabrir Docker Desktop y confirmar docker ps (2026-12-05, rollout) | ninguno: item saltado por el driver | M1 [manual]: destrabar Docker antes de UX1 — cerrar lo pesado, `wsl --shutdown`, abrir Doc... |
- [ ] UX1 sin verificación en vivo (2026-12-05): tras resolver M1 (memoria WSL 8 GB), correr `run.bat` (build de a un servicio, web al final), citar el pico de memoria del build de `web` (`docker stats` / VmmemWSL), ver la web en `WEB_PORT` con el dashboard sin ai (recomendaciones vacías, sin error en consola) y luego `docker compose --profile ia up -d` para ver que vuelven. Probar `scripts/backup.sh` sin mongodb (sale 0).
- [ ] UX2 sin verificación en vivo (2026-12-05): con la pila arriba (tras M1), `cd e2e && npx playwright test flujo-critico i18n-tema` (llega al 100 % y al certificado con clics). Smoke del visor en `/courses/<id>`: video HLS, documento y enlace en pestaña nueva, ES/EN, claro/oscuro y reduce-motion. Ojo: la spec pone `content_url` de prueba en los 2 ítems semilla del curso demo.
- [ ] UX3 sin verificación en vivo (2026-12-05): con la pila arriba, `cd e2e && npx playwright test i18n-tema` (catálogo, perfil, soporte, detalle de ticket y campana en ES/EN; default ES con navegador en inglés). Smoke claro/oscuro + reduce-motion. Confirmar los selectores `heading 'Support'` y el link del ticket creado.
- [ ] UX4 páginas con sesión sin recorrido en vivo (2026-12-06): con la pila arriba, recorrer en EN dashboard, instructor (panel, nuevo, editar: subir video, módulos) sin restos ES; smoke claro/oscuro + reduce-motion. Las públicas ya se probaron con `next dev`.
