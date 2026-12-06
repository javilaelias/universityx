## ADDED Requirements

### Requirement: JWT solo HS256 en todos los servicios
Los middlewares JWT de credentials, media, notification y sync SHALL verificar con `algorithms: ['HS256']`.

#### Scenario: token con otro algoritmo
- **WHEN** llega un token `alg: none` o uno firmado con HS512 y el mismo secreto
- **THEN** el servicio responde 401

### Requirement: /notifications/trigger exige token interno
`POST /notifications/trigger` SHALL exigir la cabecera `X-Internal-Token` igual a `INTERNAL_SERVICE_TOKEN`,
comparada en tiempo constante (SHA-256 + `timingSafeEqual`), sin escribir el token en logs.

#### Scenario: sin token o token malo
- **WHEN** se llama sin la cabecera, con un valor distinto o sin token configurado
- **THEN** responde 401 y no encola nada

#### Scenario: token correcto
- **WHEN** auth o helpdesk llaman con el token correcto y un payload válido
- **THEN** responde 202

#### Scenario: staging sin token
- **WHEN** se corre `docker compose -f docker-compose.yml -f docker-compose.staging.yml config` sin `INTERNAL_SERVICE_TOKEN`
- **THEN** falla con el mensaje del `:?`
