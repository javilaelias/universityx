## Tareas
- [x] 1. helpdesk y sync: vitest/supertest, script `test`, `vitest.config.ts`
- [x] 2. Extraer `app.ts` de `server.ts` en ambos (inyección de la BD por mock)
- [x] 3. Tests: helpdesk (14) y sync (9) con BD mockeada
- [x] 4. `ci.yml`: matriz `unit-tests` con los 7 servicios Node
- [x] 5. Puerta de salida + juvinqa

## Cierre
Puerta de salida: /code-review low (2026-12-06, UX8): 0 hallazgos; nada corregido ni descartado (antes se corrigió un error de tsc en el test, `null as never`). juvinqa APROBADO (Nivel 1, sin UI). Verificado: npm test helpdesk 14/14, sync 9/9, notification 32/32; tsc --noEmit 0 en los tres; versiones de producción del lockfile sin cambios. web no se tocó.
