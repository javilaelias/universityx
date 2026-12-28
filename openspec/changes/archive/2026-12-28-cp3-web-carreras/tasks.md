# Tareas — cp3-web-carreras (subcambio de carreras-piloto, P3)

- [x] 1 Proxies `api/programs` y `api/programs/[slug]`; tipos en `lib/api.ts`.
- [x] 2 Páginas `/programs` y `/programs/[slug]`; enlace en el Navbar; claves ES/EN.
- [x] 3 `react-markdown` en web; visor de `body_markdown`; `adr/ADR-002-react-markdown.md`.
- [x] 4 E2E `carreras.spec.ts` (malla ES/EN × claro/oscuro, tres estados, reduce-motion, markdown sin HTML crudo).
- [x] 5 `npx tsc --noEmit` en web; E2E en pila aislada.
- [x] 6 Marcar 3.1–3.3 en `carreras-piloto/tasks.md`.

## Cierre
Puerta de salida: /code-review high — 2 hallazgos, 0 corregidos, 2 descartados por estar fuera del diff de CP3 (quedan como trabajo nuevo): import-cursoapp.ts (CP2) no carga dotenv; GET /courses/:id expone body_markdown a no matriculados y a cursos sin publicar (riesgo previo de design §2; arreglarlo cambia el contrato de lms → concilio propio; mitigación: ningún importado se publica en la BD de trabajo). UI: en uxcero se recorrió Carreras → malla (ES/EN × claro/oscuro, tres estados, solo el disponible enlaza al curso), 404, visor markdown sin <script> ni href javascript:, y reduce-motion sin animación. E2E carreras 4/4 y regresión 12/12.
Re-QA tras RECHAZADO de juvinqa (barra desbordada): etiquetas del Navbar solo desde xl (title/aria-label), nombre y «Salir» desde lg, fila de la malla apilada bajo sm, /programs en el matcher del middleware; E2E nueva sin desborde a 640/768/1024; carreras 5/5 e i18n-tema 7/7.
