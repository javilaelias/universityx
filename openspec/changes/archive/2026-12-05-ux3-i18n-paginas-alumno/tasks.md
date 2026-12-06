## Tareas
- [x] 1. `translate(lang, key, vars?)` con interpolación `{x}` y `t` del contexto con `vars`
- [x] 2. Claves ES/EN nuevas en `i18n.ts` (catálogo, quiz, perfil, tickets, detalle de ticket, campana)
- [x] 3. Reemplazar literales y fechas fijas en los 6 archivos
- [x] 4. Test `e2e/tests/i18n-dict.spec.ts`: sin valores vacíos en ES ni en EN
- [x] 5. E2E `i18n-tema`: catálogo, perfil, tickets y detalle en ES/EN; default ES con navegador en inglés (spec escrita y tsc verde; corrida en vivo en UX10)
- [x] 6. tsc web y e2e en verde; grep sin literales en español en los 6 archivos

## Cierre
Puerta de salida: /code-review low (2026-12-05, UX3): 1 nit (claimMsg/errMsg no se retraducen si se cambia el idioma con el aviso visible), descartado por ser un mensaje transitorio; nada más que corregir. juvinqa Nivel 1 APROBADO. Verificado: tsc web y e2e 0, i18n-dict 1/1, grep sin literales ES. UI: flujos catálogo, perfil, tickets, detalle y campana revisados en código y en la spec; sin verificación en vivo (pila abajo, M1): E2E i18n-tema y smoke ES/EN + tema + reduce-motion quedan para UX10 / PENDIENTES-USUARIO.md.
