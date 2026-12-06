## Tareas
- [x] 1. `PublicControls` + `(auth)/layout.tsx`; en `verify/[id]` y `offline`
- [x] 2. Claves ES/EN nuevas en `i18n.ts`
- [x] 3. Instructor (panel, nuevo, editar) traducidos
- [x] 4. `verify/[id]` (VerifyView), `offline`, `RetryButton`, `sso-complete`, `IntelligentDashboard` traducidos
- [x] 5. E2E: login cambia idioma con el control; `/verify` sin sesión cambia idioma y tema
- [x] 6. tsc web y e2e en verde; i18n-dict; grep sin literales ES; recorrido de las 19 páginas

## Cierre
Puerta de salida: /code-review low (2026-12-06, UX4): 0 hallazgos; nada corregido ni descartado. juvinqa APROBADO. Verificado: tsc web y e2e 0, i18n-dict 1/1, grep sin literales ES (quedan endónimos Español/English y marcas). UI: con next dev :3399 sin backend, E2E login (idioma con el control), /verify sin sesión (idioma y tema desde la UI) y default ES con navegador en inglés en verde; recorrido EN de login, registro, recuperar, restablecer, sso-complete, verify y offline sin restos ES, control en la misma esquina; capturas oscuro + reduce-motion y móvil 390 px. Las 12 páginas con sesión: verificación estática; recorrido en vivo en UX10.
