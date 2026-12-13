## Tareas
- [x] Export de `ux_mongo_data` a `backups/ux-mongo-2026-12-13_163315.archive.gz` (restauración probada: 26 perfiles)
- [x] Retirar ai-service, MongoDB y mongo-express (compose, CI/CD, scripts, env, docs) y la IA de la web
- [x] Verificación: compose config, tsc, tests, E2E y dashboard ES/EN en pila aislada
- [x] `/code-review high`, QA, archivar

## Cierre
Puerta de salida: `/code-review high`, 6 hallazgos. Corregidos: START.bat abría :8082; `status-test.ps1` no parseaba (coma y BOM, previos); «IA Adaptativa» en docs/01; spec delta que faltaba. Documentado: los respaldos viejos de Mongo ya no se rotan (docs/06 §7). Descartados: ninguno.
Flujo manejado (juvinqa, pila aislada): registro, matrícula y dashboard en ES/EN, claro/oscuro, 375 px con reduce-motion; tareas pendientes a ancho completo, sin recomendaciones ni llamadas IA. E2E 22/22.
