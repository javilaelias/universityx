- [x] 1. lms: `notifyEnrollment` + matrícula manual e inducción, con Vitest
- [x] 2. credentials: aviso `certificate.issued`, env, compose dev/staging, con Vitest
- [x] 3. `.env.example` y docs de despliegue

## Cierre
Puerta de salida: `/code-review low` (sin hallazgos, nada que corregir ni descartar). Sin UI. Vitest lms 98/98, credentials 27 (+2 pg omitidos), tsc limpio. juvinqa APROBADO (Nivel 2: matrícula y certificado en vivo con correo en consola; imágenes compose sin probar).

Pendiente `[manual]`: SMTP real (UM6).
