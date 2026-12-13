## ADDED Requirements
### Requirement: Revocación inmediata del access token
El sistema SHALL rechazar en auth, lms, credentials y media el access token de un usuario desactivado o con rol cambiado, en un máximo de 10 s en la API y 45 s en una sesión web abierta.
#### Scenario: usuario desactivado
- **WHEN** un admin desactiva a un usuario y este hace una petición pasada la ventana de caché
- **THEN** la respuesta es 401 y la web cierra su sesión
#### Scenario: BD no disponible
- **WHEN** no se puede verificar la versión
- **THEN** la petición se rechaza con 503
