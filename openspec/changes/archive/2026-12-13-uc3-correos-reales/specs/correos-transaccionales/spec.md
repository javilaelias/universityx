## ADDED Requirements

### Requirement: Correo de matrícula
lms-service SHALL encolar `enrollment.confirmed` en el idioma de `users.language` solo cuando crea una matrícula nueva.

#### Scenario: repetir la matrícula
- **WHEN** el alumno ya estaba matriculado y vuelve a matricularse
- **THEN** no se encola ningún correo

### Requirement: Correo de certificado emitido
credentials-service SHALL avisar la emisión por `POST /notifications/trigger` con el token interno, sin que un
fallo o demora de lms cambie la respuesta de la emisión.

#### Scenario: lms caído
- **WHEN** la llamada a `/notifications/trigger` falla
- **THEN** la emisión responde 201 igual y queda una línea en el log
