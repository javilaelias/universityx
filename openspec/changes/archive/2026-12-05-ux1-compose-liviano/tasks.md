# Tareas — UX1

- [x] 1. Perfiles `ia`/`tools` en `docker-compose.yml`; quitar `ai-service` del `depends_on` de `web`
- [x] 2. Staging alineado (hereda perfiles del base)
- [x] 3. `AbortSignal.timeout` hacia ai en recommendations y dashboard; sin ai, recomendaciones vacías
- [x] 4. Build secuencial (web al final y solo) y `NODE_OPTIONS` acotado en `web/Dockerfile`
- [x] 5. `run.bat`, `CERO.ps1`, `CERO.sh`, README y CI con el mismo orden
- [x] 6. `scripts/backup.sh` tolera mongodb abajo
- [x] 7. Verificación estática: config 10/14, staging config, tsc 0, bash -n, YAML de CI (sin verificación en vivo: Docker saturado)

## Cierre
- Puerta de salida: `/code-review low` 0 hallazgos; nada corregido ni descartado; juvinqa APROBADO (Nivel 1 estático; sin UI). Sin verificación en vivo: Docker saturado (auth 120 s, lms > 8 min sin terminar; M1 de memoria WSL bloqueado) → prueba en vivo en PENDIENTES-USUARIO.md.
