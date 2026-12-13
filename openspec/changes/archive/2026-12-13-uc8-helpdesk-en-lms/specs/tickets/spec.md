## ADDED Requirements

### Requirement: Tickets servidos por lms-service
lms-service SHALL exponer `/api/tickets*` con las mismas rutas, status y formas de respuesta que helpdesk-service,
en su puerto y en el puerto publicado 4004.

#### Scenario: La web sigue igual
- **WHEN** la web llama a `HELPDESK_SERVICE_URL/api/tickets` con un JWT válido
- **THEN** recibe la misma respuesta que antes de la fusión

#### Scenario: Aviso de ticket nuevo
- **WHEN** se crea un ticket
- **THEN** lms encola `ticket.created` en la cola `notifications` sin llamada HTTP

#### Scenario: Fallo de la base
- **WHEN** la BD falla en una ruta de tickets
- **THEN** la respuesta es 500 `{message}` y el proceso sigue vivo
