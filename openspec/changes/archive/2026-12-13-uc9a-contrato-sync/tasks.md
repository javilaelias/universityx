## Tareas
- [x] Android: DTOs, mapeo, SyncWorker, consulta por usuario
- [x] Fixtures y tests de contrato (servidor y Android)
- [x] Verificar: Vitest sync, assembleDebug, testDebugUnitTest
- [ ] [manual] Sincronizar desde emulador/teléfono (UM3)

## Cierre
Puerta de salida: `/code-review high` — 5 hallazgos. Corregidos: el sync calculaba el % del curso sobre un solo ítem (verificado en PostgreSQL desechable: 1 de 4 = 25 %); contador de pendientes por usuario. Descartados: `testDebugUnitTest` en CI (workflows fuera del ítem); preexistentes: sin renovación del access token y tramo de 30 s del video. Sin cambio visual. juvinqa APROBADO (Vitest 13/13, tsc, assembleDebug + tests Android, sync real contra PostgreSQL desechable); tras su nota se declararon las fixtures como entrada de los tests de Gradle (testDebugUnitTest verde).
Para UC9: un evento con error permanente (contenido borrado) se reintenta siempre y queda en el contador.
