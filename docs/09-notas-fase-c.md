# Notas — fase C, lotes 0 y 1 (2026-12-13)

No cierra v2.0.0: los lotes 2 (multi-tenant) y 3 (SSO, SCORM/xAPI, reportes) esperan al primer cliente (UM1).

## Cambios
- Backend de 8 a 4 servicios: notificaciones, tickets y sync son módulos de lms (puertos 4003–4005 se conservan).
- Fuera ai-service y MongoDB (export en `backups/`, volumen intacto).
- Auditoría de administración y revocación inmediata del acceso al desactivar o cambiar de rol.
- Correos ES/EN de matrícula y certificado.
- Android: ES/EN, tema noche, URLs y marca configurables, contrato de sync corregido.
- Dashboard sin caída con tareas pendientes; PWA muestra `/offline` sin red.

## Supuestos
SMTP, FCM y Android en dispositivo quedan sin probar (ver `PENDIENTES-USUARIO.md`).

## Criterios de aceptación
`CERO.sh` desde un clon limpio deja los 7 contenedores sanos, con los puertos 4001–4005 respondiendo
y las migraciones hasta 013. En este cierre no se repitieron la E2E, Vitest ni `tsc`.

## Riesgos
- La BD de trabajo no tiene la migración 012: crear o editar usuarios en `/admin` responde 500.
- Los contenedores viejos de sync, helpdesk y notification ocupan 4003–4005: lms no arranca al redesplegar.

## Despliegue (pila de trabajo)
1. `bash scripts/backup.sh`
2. Aplicar `infra/migrations/012-admin-audit.sql` (comandos en `docs/06-despliegue.md`).
3. `docker rm -f universidadx-sync-service-1 universidadx-helpdesk-service-1 universidadx-notification-service-1`
4. `run.bat`

## Rollback
Volver al tag `pre-consolidacion` en un checkout aparte y reconstruir con `docker compose up -d --build`.
Las migraciones 012 y 013 solo agregan; restaurar datos (`scripts/restore.sh`) solo si se dañaron.
El tag apunta al cierre de UC6: revierte la consolidación, los correos, el retiro de la IA y la revocación;
conserva la auditoría (UC4a), así que la migración 012 sigue haciendo falta.
