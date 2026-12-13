Riesgo: seguridad — toca auth/sesiones en los cuatro servicios y en la web.

## Por qué
Desactivar un usuario o cambiarle el rol revoca sus refresh tokens, pero su access JWT sigue valiendo hasta 15 min.

## Qué cambia
- `users.token_version` (migración 013) y claim `tv` en el access token.
- auth, lms (REST y notification), credentials y media comparan `tv` e `is_active` contra la BD (caché 10 s, fail-closed con 503).
- `PATCH /auth/admin/users/:id` incrementa la versión en la misma transacción que la auditoría (UC4a) cuando cambian rol o estado.
- Ruta nueva `GET /auth/session` (204/401) y la web cierra la sesión NextAuth cuando el backend la da por revocada.

## Fuera de alcance
Android (su refresh ya queda revocado), logout-all y reset de contraseña (no incrementan `tv`).
