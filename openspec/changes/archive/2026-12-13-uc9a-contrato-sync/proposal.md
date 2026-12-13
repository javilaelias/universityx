Riesgo: novedoso — contrato HTTP compartido entre Android y sync-service.

## Why
El APK envía `POST /sync/batch` en snake_case, sin `deviceId` ni `occurredAt` y con claves que no son UUID:
el servidor responde 400 a todo lote, así que el progreso offline nunca llega.

## What Changes
- El contrato del servidor es el canónico y no cambia; Android lo adopta.
- sync-service: el avance del curso se recalcula sobre todos sus contenidos (antes, sobre uno solo).
- Se marca sincronizado solo lo que vuelve `applied`/`skipped`.
- Las filas ya encoladas en el APK instalado se traducen al enviar (sin migración de Room).
- Solo se envían los eventos del usuario con sesión (el servidor atribuye el lote al token).
- Fixtures en `services/sync-service/src/__tests__/contract/`, validadas desde el servidor y desde Android.

Integración: módulo existente; sin librerías nuevas.
