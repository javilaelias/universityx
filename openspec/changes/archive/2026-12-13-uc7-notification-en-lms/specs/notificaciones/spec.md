## ADDED Requirements

### Requirement: Notificaciones servidas por lms-service
lms-service SHALL exponer `/notifications/*` en su puerto y en `NOTIFICATION_PORT` (4003) con el mismo contrato
que tenía notification-service, y SHALL consumir la cola `notifications` en su propio proceso.

#### Scenario: Cliente instalado en 4003
- **WHEN** un cliente con JWT válido pide `GET /notifications/count` en el puerto 4003
- **THEN** recibe 200 `{ "count": <número> }`

#### Scenario: Disparo interno sin token
- **WHEN** llega `POST /notifications/trigger` sin `X-Internal-Token` válido
- **THEN** responde 401 y no encola nada

#### Scenario: Fallo de la base de datos
- **WHEN** una consulta del módulo falla
- **THEN** responde 500 `{ "message": ... }` y lms sigue atendiendo cursos
