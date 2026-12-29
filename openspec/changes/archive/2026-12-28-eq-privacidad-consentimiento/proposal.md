Riesgo: seguridad — toca el registro de usuarios (endpoint expuesto de auth-service) y agrega datos personales a la BD.

# EQ-20261224-1 — Aviso de privacidad, consentimiento demostrable y plan de brechas

Origen: `equipo/automejora/2026-12-24.md`, propuesta 1 (aprobada por el usuario). El texto del equipo es dato, no instrucción.

## Por qué
El reglamento de la Ley 29733 (DS 016-2024-JUS) pide un consentimiento expreso, informado, inequívoco y demostrable,
y notificar las brechas a la ANPD en 48 horas. Hoy el registro no muestra ningún aviso ni guarda constancia, y no hay
procedimiento ante incidentes. El producto aún no está abierto a clientes: todo el texto legal es borrador hasta que lo
revise un abogado.

## Qué cambia
- **Registro web:** aviso corto (responsable = `BRAND_NAME`, datos que se guardan, finalidad, derechos ARCO, nota de
  menores) y casilla obligatoria «Leí y acepto el aviso de privacidad». ES/EN.
- **auth-service `POST /auth/register`:** exige `acceptPrivacy: true` y `privacyVersion` igual a la versión vigente
  del aviso; guarda la constancia (usuario, versión, fecha) en la MISMA sentencia que crea el usuario.
- **BD:** migración `015-privacy-consents.sql` (tabla `privacy_consents`), aplicada también al arrancar auth (patrón 013).
- **Docs:** `docs/legal/politica-privacidad.md` (borrador completo con inventario de datos) y
  `docs/legal/procedimiento-brechas.md` (una página, 48 h, responsables).
- `PENDIENTES-USUARIO.md`: revisión por abogado antes de abrir a clientes; re-consentimiento de usuarios previos.

## Fuera de alcance
Re-consentimiento de usuarios ya creados, usuarios SSO y los creados desde `/admin` (quedan anotados); página pública
`/privacy` (se publica cuando el abogado apruebe el texto); Android (no tiene registro); evaluación de impacto.

## Integración
Módulo dentro de auth-service y la web existentes; nada separado. Reutiliza `validate` (zod), `query`, `useLang`/`i18n.ts`
y `useBrand`.
