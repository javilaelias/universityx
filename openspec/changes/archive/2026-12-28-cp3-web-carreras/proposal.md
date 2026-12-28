Riesgo: novedoso — primera pantalla de carreras y primera dependencia de render de markdown en la web; no toca auth, secretos ni contratos HTTP (lee los endpoints de CP1 tal cual).

# CP3 — web de carreras

## Por qué
Tarea P3 de `carreras-piloto` (3.1–3.3). El LMS ya expone `GET /api/programs` y `/api/programs/:slug` (CP1) y el
importador escribe `body_markdown` en los ítems (CP2), pero la web no muestra carreras ni ese texto.

## Qué cambia
- Proxies `web/src/app/api/programs/route.ts` y `programs/[slug]/route.ts` (patrón de `api/courses`, `LMS_SERVICE_URL`).
- Páginas `(app)/programs` (lista de carreras) y `(app)/programs/[slug]` (malla por ciclo: curso, créditos, área,
  estado; `available` enlaza a `/courses/[id]`, los otros dos estados no enlazan). Enlace «Carreras» en el Navbar.
- Visor: un ítem con `body_markdown` se abre con `react-markdown` (MIT; sin `rehype-raw`, así el HTML crudo se
  muestra como texto; URLs filtradas por `defaultUrlTransform`). `adr/ADR-002-react-markdown.md` de una línea.
- i18n ES/EN en `web/src/lib/i18n.ts`, tokens de tema, transición de entrada existente (`ux-appear`) bajo reduce-motion.
- E2E `e2e/tests/carreras.spec.ts`: siembra su propia carrera de prueba (3 cursos, uno por estado) y recorre la malla
  ES/EN × claro/oscuro; reduce-motion sin animación.

## Fuera de alcance
Datos reales del piloto (P4), Android, columnas EN de carreras, filtro de `GET /courses/:id` por `is_published`.

## Nota de orden
`tasks.md` del padre pone la revisión de 2.5 antes de P3. Esa puerta valida el mapeo del importador; la web solo lee
la API, así que no depende de ella. La cola trae CP3 ahora y 2.5 sigue `[manual]`.
