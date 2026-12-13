Riesgo: mecánico — usa plantillas, cola y token interno ya existentes; no cambia contratos HTTP.

# UC3: correos de matrícula y certificado

## Qué
- lms: al crear una matrícula (manual o de inducción) se encola `enrollment.confirmed` en proceso.
- credentials: al emitir un certificado llama a `POST /notifications/trigger` (`certificate.issued`) con
  `X-Internal-Token`, timeout 3 s, sin esperar ni fallar la emisión.
- Idioma del correo: `users.language` (ES por defecto). SMTP por las variables que ya existen.

## Fuera
Cambios de plantillas, UI, sincronizar `users.language` con el selector de la web.
