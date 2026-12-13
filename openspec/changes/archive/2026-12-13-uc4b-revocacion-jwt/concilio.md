VEREDICTO: APROBADO CON CAMBIOS
Profundidad: 5 + lente seguridad — auth/sesiones, esquema y contrato nuevo.
Arq. software: OK — helper único por servicio sobre los middleware existentes; sin librería compartida que hoy no existe.
Arq. solución: CON CAMBIOS — PostgreSQL ya presente, sin dependencias; el ALTER al arrancar es necesario porque las migraciones no corren en una BD viva.
Cambios exigidos (aplicados a design/spec/tasks):
1. Plazos separados: API ≤ 10 s, web ≤ 45 s.
2. Al expulsar: `/login?error=SessionRevoked` con mensaje ES/EN.
3. session-check no consulta con el access token vencido o a < 30 s de vencer; red/503 → `revoked:false`.
4. `role` y `token_version` salen del mismo SELECT/RETURNING en cada emisor; si el ALTER falla, auth no escucha.
5. Pool de credentials con `connectionTimeoutMillis`; middleware async sin rechazos sin capturar.
6. Sin cambio en `lib/api.ts` (su objeto `api` no se usa; basta el sondeo).
7. Tests extra: token sin `tv`, relectura con `tv` mayor, `optionalAuth` revocado.
Mayor riesgo y mitigación: BD viva sin la columna deja a todos sin login → ALTER idempotente al arrancar auth y prueba en pila aislada.
Disidencia: comparar `role`/`is_active` sin `token_version` evita migración y claim; se descarta porque el ítem y el plan fijan `token_version`, y sin ella un cambio deshecho revive el token viejo.
Riesgo aceptado: tras reset de contraseña o logout-all el access token vale hasta 15 min (fuera del ítem).
Reutilizar del registro: nada externo; transacción y auditoría de UC4a, SessionKeeper, `signOut` de NextAuth.
