# Tareas

- [x] 1. Migración `infra/migrations/015-privacy-consents.sql` y su aplicación al arrancar en `services/auth-service/src/server.ts`.
- [x] 2. `services/auth-service/src/lib/privacy.ts` + `registerSchema` + CTE en `register`; Vitest: 201 guarda constancia con la versión, 400 sin aceptar, 400 con versión vieja.
- [x] 3. Web: `web/src/lib/privacy.ts`, aviso y casilla en `register/page.tsx`, claves ES/EN; E2E `helpers.register` marca la casilla.
- [x] 4. `docs/legal/politica-privacidad.md` y `docs/legal/procedimiento-brechas.md`; filas en `PENDIENTES-USUARIO.md`; nota en `docs/06-despliegue.md` para aplicar 015.
- [x] 5. Verificación: Vitest auth, `npx tsc --noEmit` en web, E2E si Docker responde.

## Cierre
Puerta de salida: `/code-review high` — 1 hallazgo, descartado por estar fuera del diff (`import-cursoapp.ts`, URL absoluta de figuras con `MEDIA_EXTERNAL_URL`; es de otro ítem y queda como trabajo nuevo). Revisión de seguridad por subagente (criterios, sin skill): ningún hallazgo alto ni medio; se corrigieron 2 bajos (el aviso no mencionaba la verificación pública del certificado y prometía conservar los datos «2 años» sin un borrado que lo cumpla). juvinqa rechazó una vez por contraseñas ficticias literales en los tests; se corrigieron con constantes de fixture. UI: flujo de registro por la web (aviso, desplegable y casilla obligatoria) recorrido en la E2E flujo-critico, en la pila uxcero, con la constancia comprobada en la BD; i18n-tema 6/6 (ES/EN y claro/oscuro). El `<details>` nativo no tiene animación, así que reduce-motion no aplica.
