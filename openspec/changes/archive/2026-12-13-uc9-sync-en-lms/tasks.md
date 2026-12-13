## Tareas
- [x] Línea base: Vitest de sync-service (fixtures UC9a) en verde antes de mover
- [x] Módulo en `lms-service/src/modules/sync/` + tests y fixtures movidos
- [x] compose/staging (4005 → lms), CI, CD, dependabot, scripts, docs; rutas de fixtures en Android
- [x] Verificación: Vitest lms, `tsc` lms y web, `testDebugUnitTest assembleDebug`, actionlint, config de staging, pila aislada `uxuc9` (sync real en 4005)
- [ ] [manual] APK de UC9a sincroniza contra la pila nueva (UM3)

## Cierre
Puerta de salida: `/code-review high`: 7 hallazgos; corregidos 2 (huérfano de sync en docs/06, comentarios de ci.yml); descartados 5 por ser anteriores al diff (dueDate «Hoy», nota mínima de quiz offline —anotada en PENDIENTES-USUARIO—, idempotencia de attempts, `gradlew test` sin URLs de release, puerto 5437 en START.bat). juvinqa: APROBADO. Verificado: Vitest lms 112/112, `tsc` lms y web, testDebugUnitTest + assembleDebug, actionlint, pila aislada `uxuc9` (sync real en el puerto 4005 remapeado; lote de 200 en 4,9 s). Sin cambios de UI.
