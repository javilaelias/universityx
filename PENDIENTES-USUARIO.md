# Pendientes del usuario — UniversidadX

Depurado al cerrar v1.0.0 (2026-12-06). La E2E completa (19/19) corrió en una pila aislada: lo que verificaban
UX2, UX3, recuperar contraseña y los 2 fallos previos de la E2E ya está cubierto.

- [ ] `[manual]` (2026-12-04) Actualizar la copia `universityx` de la PC del cuarto: `git pull` cuando el driver haya pusheado el cierre de v1.0.0.
- [ ] `[manual]` (2026-12-06, UX6) En el `.env` raíz del servidor de staging, definir `INTERNAL_SERVICE_TOKEN` (`openssl rand -hex 32`): sin él `docker compose ... config/up` falla.
- [ ] (2026-12-06, UX9) `run.bat` en la pila de trabajo: el puerto 5436 de la BD lo ocupa `noticias-postgres`. Cambiar `POSTGRES_PORT` en el `.env` raíz (p. ej. 5437) o detener noticias, y doble clic en `run.bat`: confirmar http://localhost:3300 sano y citar el pico de memoria del build de `web` (UX1). Borrar los contenedores huérfanos `ux_ai`, `ux_mongo`, `ux_mongo_express`, `ux_pgadmin` (`docker rm`).
- [ ] BD de trabajo (si no lo están): aplicar `infra/migrations/008`, `009`, `010` (comandos en `docs/06-despliegue.md`).
- [ ] Smoke visual en la pila de trabajo: en EN, instructor (panel, nuevo, editar: subir video, módulos) sin restos en ES; registro con contraseña débil y 6 logins fallidos (mensajes ES/EN); sesión abierta > 15 min sigue llamando a la API.
- [ ] Inducción: marcar un curso publicado como inducción en `/admin`, registrar un usuario nuevo y ver la insignia en el dashboard.
- **Push FCM:** crear el proyecto Firebase y poner `android/app/google-services.json` (no se versiona); compilar la app Android y probar el push en un dispositivo; en el VPS, montar el JSON de la cuenta de servicio, definir `FCM_CREDENTIALS_FILE` y aplicar la migración 009 (Propuesta B).

| # | Pendiente | Valor provisional con el que sigue la cola | Bloquea |
|---|---|---|---|
| 1 | [humano] crear %USERPROFILE%\.wslconfig con memory=8GB, wsl --shutdown, reabrir Docker Desktop y confirmar docker ps (2026-12-05, rollout) | ninguno: item saltado por el driver | M1 [manual]: destrabar Docker antes de UX1 — cerrar lo pesado, `wsl --shutdown`, abrir Doc... |
| 2 | [humano] correr git pull en la copia universityx de DESKTOP-S1F6S95 tras el push de v1.0.0 del driver (2026-12-06, rollout) | ninguno: item saltado por el driver | M2 [manual]: actualizar la copia `universityx` de la PC del cuarto (`git pull`) tras el pu... |
| 3 | [humano] hacer a mano el smoke en navegador real (recuperar contraseña, endurecer-auth, inducción con usuario nuevo) en ES/EN y claro/oscuro sobre la BD de trabajo (2026-12-06, rollout) | ninguno: item saltado por el driver | M3 [manual]: smoke en navegador real de los pendientes ya listados en `PENDIENTES-USUARIO.... |
