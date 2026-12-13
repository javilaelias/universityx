- [x] Migración 013 + ALTER al arrancar auth-service
- [x] Claim `tv`, bump en updateUser, `GET /auth/session`
- [x] `token-version.ts` y middleware en auth, lms (REST, notification, optionalAuth), credentials, media
- [x] Web: `/api/session-check`, SessionKeeper, mensaje en login ES/EN
- [x] Tests por servicio (401 revocado, 503 sin BD) y E2E de sesión web que cae
- [x] docs/06: migración 013

## Cierre
Puerta de salida: `/code-review high` (1 important + 2 nits + 3 preexistentes) y security-review por subagente (skill corrida: sin hallazgos). Sin correcciones de código. Descartados: migración 012 sin aplicar en la BD de trabajo (preexistente UC4a, pendiente `[manual]` actualizado); pestaña dormida sin mensaje (indistinguible de un vencimiento normal); `depends_on` de auth (falla cerrado y se recupera solo); Android sin refresh ante 401, fechas «Hoy» y avisos de tickets en es (preexistentes, fuera del ítem). UI: desactivar con sesión abierta → `/login?error=SessionRevoked`, visto en ES/EN, claro/oscuro, reduce-motion.
QA: juvinqa APROBADO. Vitest auth 85, lms 119, credentials 32 (+2 skip), media 19; tsc limpio; Playwright 23/23 en pila aislada `uxcero`; columna borrada y recreada al reiniciar auth.
