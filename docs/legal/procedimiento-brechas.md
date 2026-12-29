# Procedimiento ante brechas de datos personales — BORRADOR

> Pendiente de revisión por abogado. Marco: DS 016-2024-JUS (notificación a la ANPD en **48 horas**, art. 34 según
> resumen secundario; confirmar con el texto oficial). Sin datos personales ni secretos en este archivo: los
> contactos reales van en el contrato con cada academia.

## Roles (con suplente)
- **Coordinador del incidente:** operador de la plataforma `[nombre/rol]`; suplente `[nombre/rol]`.
- **Responsable legal:** la academia cliente `[rol]`; suplente `[rol]`. Decide y firma la notificación a la ANPD.
- **Técnico:** quien administra el servidor `[rol]`; suplente `[rol]`.

## Pasos (el reloj de 48 h corre desde que se detecta)
1. **Detectar y avisar (hora 0).** Quien lo note avisa al coordinador. Se anota fecha y hora en el registro.
2. **Contener (≤ 4 h).** Cortar el acceso: rotar `JWT_SECRET` y claves del `.env`, desactivar cuentas
   comprometidas (revoca sus sesiones en ≤ 10 s), cerrar el puerto o servicio expuesto. Nunca `docker compose down -v`.
3. **Preservar evidencia.** Antes de cambiar nada más: `scripts/backup.sh`, copia de los logs de los contenedores
   (`docker compose logs --no-color > incidente-<fecha>.log`) y de `admin_audit_log`. Guardar fuera del servidor.
4. **Evaluar (≤ 24 h).** Qué datos, cuántos titulares, desde cuándo, si hay menores, si los datos estaban cifrados
   o hasheados (las contraseñas lo están).
5. **Notificar a la ANPD (≤ 48 h).** El responsable legal envía: naturaleza del incidente, datos y titulares
   afectados, consecuencias probables, medidas tomadas y contacto.
6. **Avisar a los titulares** si hay riesgo para ellos: qué pasó, qué datos, qué hacer (p. ej. cambiar la
   contraseña) y a quién escribir.
7. **Cerrar y registrar.** Causa raíz, corrección (ítem en la cola del proyecto) y lección aprendida.

## Plantilla de registro
```
Incidente: <id>   Detectado: <fecha hora>   Por: <rol>
Datos afectados: <tipos>   Titulares: <número aprox.>   Menores: sí/no
Contención: <qué y cuándo>   Evidencia guardada en: <ubicación>
Notificación ANPD: <fecha hora>   Aviso a titulares: <fecha hora / no aplica y por qué>
Causa raíz: <...>   Corrección: <ítem>   Cerrado: <fecha>
```
