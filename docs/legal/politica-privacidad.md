# Política de privacidad — BORRADOR

> **Borrador sin validez legal hasta que lo revise un abogado** (pendiente en `PENDIENTES-USUARIO.md`, sección
> «Antes de abrir a clientes»). Marco: Ley 29733 y su reglamento DS 016-2024-JUS (Perú). Los datos entre `[ ]`
> los completa la academia cliente.

Versión del aviso: **2026-12-28** (constante `PRIVACY_NOTICE_VERSION` en `web/src/lib/privacy.ts` y
`services/auth-service/src/lib/privacy.ts`). Si cambia el texto del aviso, se sube la versión en ambos lados y se
agrega abajo el texto nuevo; los anteriores no se borran (la constancia solo guarda la versión).

## 1. Responsable y encargado
- **Responsable del tratamiento:** la academia que ofrece los cursos (`BRAND_NAME` en la plataforma).
  Razón social, RUC, domicilio y correo de privacidad: `[completar]`. `BRAND_NAME` es la marca, no
  necesariamente la razón social.
- **Encargado del tratamiento:** quien opera la plataforma UniversidadX por cuenta de la academia, según el
  contrato entre ambos `[completar]`.

## 2. Datos que se tratan y para qué

- **Cuenta** (`users`, `user_credentials`): nombre, correo, rol, idioma, foto opcional y hash de contraseña
  (bcrypt; la contraseña no se guarda). Para identificar al estudiante y darle acceso.
- **Aprendizaje** (`enrollments`, `progress`, `quiz_attempts`, `session_attendance`): matrículas, avance,
  respuestas y notas, asistencia. Para seguir el aprendizaje y emitir certificados.
- **Certificados e insignias** (`badges`, `user_badges`): nombre, curso y fecha. Para emitir la credencial y que
  cualquiera la pueda verificar en `/verify`.
- **Soporte** (`support_tickets`, `ticket_messages`): lo que el estudiante escribe. Para atender la consulta.
- **Notificaciones** (`notifications`, `device_tokens`): avisos y el token del teléfono. Para avisar de
  matrículas, certificados y novedades.
- **Seguridad** (`password_reset_tokens`, `admin_audit_log`, contador de intentos en Redis): hash del token de
  recuperación, acciones de administradores con su IP, hash del correo para el bloqueo tras intentos fallidos.
  Para proteger las cuentas.
- **Constancia de privacidad** (`privacy_consents`): usuario, versión del aviso y fecha de aceptación. Para
  demostrar el consentimiento.

No se piden datos sensibles. No se usan los datos para publicidad ni se venden.

## 3. Base legal
Consentimiento expreso del titular al registrarse (casilla obligatoria, sin marcar por defecto) y ejecución de la
relación educativa con la academia.

## 4. Destinatarios y transferencias
- Proveedor de correo (SMTP) de la academia: avisos de matrícula y certificado.
- Firebase Cloud Messaging (Google): notificaciones de la app Android; puede implicar transferencia internacional
  `[el abogado confirma si hace falta informarla aparte]`.
- Servidor donde se aloja la plataforma: `[proveedor y país]`.

## 5. Conservación (propuesta)
- Mientras la cuenta exista o hasta que el titular pida la supresión. Un plazo máximo tras la desactivación
  (p. ej. 2 años) exige un borrado programado que hoy no existe: lo decide la academia con el abogado.
- Los certificados emitidos se conservan para que sigan siendo verificables.
- Desactivar una cuenta conserva la constancia de privacidad; borrar la cuenta (cancelación) la elimina junto con
  los demás datos (`ON DELETE CASCADE`).

## 6. Derechos ARCO
El titular puede pedir acceso, rectificación, cancelación u oposición por el canal de soporte de la academia
`[correo o formulario concreto]`. Plazos de respuesta según el reglamento `[el abogado confirma]`.

## 7. Menores de edad
El aviso pide que quien tenga menos de 18 años se registre con autorización de su madre, padre o tutor. La
plataforma no verifica la edad. Una academia con estudiantes menores debe recoger la autorización del tutor por su
cuenta y evaluar con el abogado si el volumen exige una evaluación de impacto. El artículo exacto sobre la edad
mínima para consentir **no está confirmado**.

## 8. Seguridad
Contraseñas con bcrypt, JWT con revocación inmediata, bloqueo tras 5 intentos fallidos, cabeceras de seguridad,
auditoría de acciones de administradores, respaldos (`scripts/backup.sh`). Incidentes:
`docs/legal/procedimiento-brechas.md`.

## 9. Usuarios sin constancia
Los usuarios creados antes del 2026-12-28, por SSO o desde `/admin` no tienen constancia. Re-consentimiento
pendiente (ver `PENDIENTES-USUARIO.md`).

## Aviso corto — versión 2026-12-28 (texto exacto de la pantalla de registro)

**ES**
- {marca} usará tu nombre, correo, avance en los cursos, notas y certificados solo para darte acceso a la
  plataforma, seguir tu aprendizaje y emitir tus certificados.
- *Más detalles sobre tus datos:*
  - Responsable: {marca}. Tus datos se guardan mientras tengas cuenta o hasta que pidas borrarlos. Los
    certificados emitidos se conservan y cualquiera con su enlace puede verificar tu nombre, el curso y la fecha.
  - Solo los compartimos con quienes nos ayudan a prestar el servicio: el proveedor de correo (avisos de matrícula
    y certificados) y el de notificaciones de la app móvil. No los vendemos ni los usamos para publicidad.
  - Puedes pedir acceder, corregir, borrar u oponerte al uso de tus datos (derechos ARCO) a través del canal de
    soporte de {marca}. Si no aceptas, no podemos crear tu cuenta.
  - Si tienes menos de 18 años, regístrate con la autorización de tu madre, padre o tutor.
- Casilla: «Leí y acepto el aviso de privacidad.»

**EN**
- {brand} will use your name, email, course progress, grades and certificates only to give you access to the
  platform, track your learning and issue your certificates.
- *More about your data:*
  - Data controller: {brand}. Your data is kept while you have an account or until you ask us to delete it. Issued
    certificates are kept, and anyone with their link can verify your name, the course and the date.
  - We only share it with providers that help us run the service: the email provider (enrollment and certificate
    notices) and the mobile app notification provider. We never sell it or use it for advertising.
  - You can ask to access, correct, delete or object to the use of your data (ARCO rights) through the {brand}
    support channel. If you do not accept, we cannot create your account.
  - If you are under 18, register with the permission of your parent or guardian.
- Checkbox: "I have read and accept the privacy notice."
