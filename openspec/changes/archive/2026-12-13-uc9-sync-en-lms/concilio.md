VEREDICTO: APROBADO CON CAMBIOS
Profundidad: 5 — señal que la decidió: contrato HTTP compartido entre el APK instalado y el servidor.
Arq. software: CON CAMBIOS — mismo patrón de módulo de UC7/UC8, pero el recálculo sin esperar no puede competir por el `pool` compartido (timeout de 5 s) con cursos y tickets.
Arq. solución: OK — ADR-001 ya lo fija: mismo puerto publicado, un proceso y una imagen menos, sin dependencias nuevas.
Reutilización: `requireAuth` de notification, patrón `modules/<nombre>/index.ts` de UC8, fixtures de UC9a.
Cambios exigidos (aplicados en proposal/tasks):
- `await` del recálculo de avance en `/sync/batch` (misma respuesta, concurrencia acotada).
- Tests: JSON mal formado 400, lote > 1 MB 413, lote entre 200 KB y 1 MB aceptado, 404, `/status` con BD caída.
- `SYNC_SERVICE_URL` en CI pasa a `:4002` (no se quita). Sin test jwt-alg duplicado.
- Contenedor huérfano: fila en `PENDIENTES-USUARIO.md` (`docker rm -f` antes del despliegue local). Reversa: la de ADR-001.
Mayor riesgo y mitigación: que el APK deje de sincronizar — fixtures sin tocar antes y después, y sync real en 4005 en pila aislada.
Disidencia: Riesgo/QA advierte que hasta 200 recálculos concurrentes pueden agotar el `pool` y tumbar peticiones de cursos; se acoge con `await`.
