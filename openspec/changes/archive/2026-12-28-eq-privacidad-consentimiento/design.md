# Diseño

## Datos
`infra/migrations/015-privacy-consents.sql` (idempotente):
```sql
CREATE TABLE IF NOT EXISTS privacy_consents (
  id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id        UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  notice_version VARCHAR(20) NOT NULL,
  accepted_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_privacy_consents_user ON privacy_consents(user_id);
```
Solo lo necesario para demostrar (quién, qué versión, cuándo). Sin IP ni user-agent: no son necesarios y serían más
datos personales. `server.ts` aplica las mismas sentencias al arrancar (como la 013), porque initdb no corre sobre un
volumen con datos y sin la tabla el registro fallaría.

## Contrato
`registerSchema` agrega `acceptPrivacy: z.literal(true)` y `privacyVersion: z.literal(PRIVACY_NOTICE_VERSION)` → 400
del middleware `validate` si falta o no coincide. `PRIVACY_NOTICE_VERSION = '2026-12-28'` vive en
`services/auth-service/src/lib/privacy.ts` y en `web/src/lib/privacy.ts` (dos paquetes sin código compartido); si
divergen, el registro responde 400 y lo detecta la E2E del flujo crítico (que registra por la UI).

## Atomicidad (cambio 3 del concilio)
Una sola sentencia: `WITH u AS (INSERT INTO users ... RETURNING ...), cr AS (INSERT INTO user_credentials ... SELECT
id, $3 FROM u), pc AS (INSERT INTO privacy_consents ... SELECT id, $4 FROM u) SELECT * FROM u`. Sin cuenta sin
contraseña ni sin constancia. Los mocks de Vitest pasan de 3 a 2 llamadas (chequeo de email + CTE) y todos los envíos
de registro llevan los campos nuevos.

## Borrado (cambio 5)
`ON DELETE CASCADE`: desactivar una cuenta conserva la constancia; borrarla (cancelación ARCO) la elimina con el resto.

## Reversa y despliegue (cambio 6)
Respaldo antes de aplicar 015 en la BD de trabajo; auth y web se despliegan juntos. Revertir el código deja la tabla
(sin DROP), inofensiva.

## Web
`register/page.tsx`: bloque de aviso corto (texto pequeño, tokens existentes, claro/oscuro) bajo los campos y casilla
`required` con `id` y `label` asociados. Body: `{ email, password, fullName, acceptPrivacy, privacyVersion }`. El proxy
`/api/register` reenvía el body sin cambios. Claves nuevas `register.privacy_*` en ES y EN de `i18n.ts`. Sin
animación nueva salvo el `<details>` nativo (sin transición).
El desplegable lleva canal ARCO (correo de contacto de la marca), conservación, destinatarios y qué pasa si no acepta.

## Documentos
`docs/legal/politica-privacidad.md`: responsable (la academia cliente; UniversidadX como encargado), inventario de
datos por tabla, finalidades, base legal, plazos de conservación propuestos, derechos ARCO, transferencias (SMTP,
FCM), menores, seguridad, versión. `docs/legal/procedimiento-brechas.md`: detectar → contener → evaluar → notificar a la
ANPD ≤ 48 h → avisar a titulares → registrar; con responsables y plantilla de registro.
