# Tareas — cp2-importador-cursoapp (subcambio de carreras-piloto, P2)

- [x] 1 `infra/seeds/figuras.mjs` con el validador SVG; `seeds.test.mjs` lo importa.
- [x] 2 Generador: exportar `generateClass` (sin cambiar el CLI) y espaciar llamadas (`CURSOAPP_PACE_MS`, 3,5 s).
- [x] 3 `import-cursoapp.ts` + script npm; `CURSOAPP_*` en `.env.example`; `infra/media/` en `.gitignore`.
- [x] 4 media-service: `/media/figures` + test; bind en `docker-compose.yml`.
- [x] 5 Vitest con cursoapp simulado (casos de 2.4 + figuras); tsc; tests de seeds.
- [x] 6 Marcar 2.1–2.4 en `carreras-piloto/tasks.md`; 2.5 → `PENDIENTES-USUARIO.md`.

## Cierre
Puerta de salida: /code-review high — 4 hallazgos, 4 corregidos (timeout del reintento 429 creado por intento; enlace figuras/ no citado aborta; CLI no se cuelga sin Redis; CURSOAPP_FIGURES_DIR relativo al repo), 0 descartados. Revisión de seguridad (subagente, criterios sin skill): 1 baja (fetch seguía redirecciones con credenciales) → redirect:'error'. Del concilio se descartó quitar style-src 'unsafe-inline' (la cola lo fija). Sin UI. juvinqa APROBADO (Nivel 2 con Postgres descartable y cursoapp simulado).
