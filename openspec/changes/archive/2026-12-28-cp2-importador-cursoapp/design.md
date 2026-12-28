# Diseño — CP2 (difiere de `carreras-piloto` §3–§4 donde lo dice; manda este archivo)

## Fuente de cada clase
`plan-piloto.json` da el curso (`slug`, `title`, `classes[10]`). Para la clase n:
1. `infra/seeds/clases/<slug>/clase-NN.json` existe → se usa tal cual (revisada o en revisión; el estado no frena).
2. No existe → `generateClass` del generador (se exporta desde `scripts/generar-clase-cursoapp.mjs`, mismo flujo y
   detección de respaldo que hoy) la escribe en esa ruta y se usa. Así toda clase queda en el repo para revisión.
Preflight (`GET /api/health`, `aiConfigured`) y login solo si falta al menos una clase. El generador espacia el
inicio de cada llamada 3,5 s (`CURSOAPP_PACE_MS`; cursoapp admite 20 req/min por IP) y ante 429 respeta `Retry-After`. La reserva de turno es
serializada (también con `Promise.all`) y el reintento por 429 no gasta el reintento por forma inválida.
Se descarta `attemptNumber:2/3` (§3): no hay pilares de cursoapp; el banco del parcial y del final es la **práctica de
los acápites** de cada clase, que no se muestra en la lectura (así el examen no repite lo ya resuelto).

## 16 semanas (módulos, `position` 1–16)
- 1 Sílabo: `document` con plantilla (tema, las 10 clases, evaluación, `passing_score` 60 %).
- 2–7 y 9–12 Clase 1–10: `document` Lectura (intro + acápites con conceptos, ejemplos y aplicación), `document`
  Ideas clave (las 20 conclusiones), `quiz` Evaluación (las 3 preguntas de la clase).
- 8 Parcial: `quiz` con `practice[0]` de los acápites 1 y 2 de las clases 1–6 (12).
- 13–15 Proyecto aplicado: un `assignment` por semana (avance 1, avance 2, entrega) con plantilla.
- 16 Final: `quiz` con `practice[0]` del acápite 3 de las clases 1–10 (10; disjunta del parcial).
Quizzes: `quizzes.passing_score` 60, preguntas (con `explanation`) y opciones en orden, `is_correct` según
`correctOptionIndex`. Al terminar, la salida lista las clases que siguen `in_review`.

## Ubicación
`src/scripts/import-cursoapp.ts` carga el generador y `figuras.mjs` con `require()` de ESM (Node 22.12+) y ruta calculada: tsc no los
resuelve ni los compila, y el build de la imagen no cambia. Se corre desde el repo (`npm run import:cursoapp`).

## Escritura
Todo en `withTransaction`: `SELECT … FOR UPDATE` del curso por `slug`; si no existe, se crea (`is_published=false`,
título del plan). Con módulos: sin `--replace` aborta; con `--replace` solo si `source='cursoapp'`, el curso no está publicado y no hay
filas en `progress`, `offline_downloads` ni `quiz_attempts` de sus ítems (borrar módulos las borraría en cascada). Marca `source='cursoapp'`, nunca publica. Tras el COMMIT,
Redis se conecta y se cierra en el script; `cacheInvalidate` de `course:<id>`, `courses:list:*` y `programs:*`; si Redis falla, aviso (TTL 300 s).
`--remove`: curso con `source='cursoapp'`, sin publicar y con las mismas guardas → borra módulos, `source=NULL` (queda `coming_soon`).
Validación zod de cada clase (forma de `validateClass`) antes de abrir la transacción.

## Figuras
El validador SVG pasa de `seeds.test.mjs` a `infra/seeds/figuras.mjs` (lo usan el test y el importador). Cita válida
= `figuras/clase-NN-tema.svg`, con alt, existente y que pasa la lista blanca; si no, aborta. Una cita en un quiz aborta (solo lectura e ideas clave admiten figuras). Rutas resueltas
desde el archivo del script, no desde el cwd. Se escribe en
`CURSOAPP_FIGURES_DIR` (default `infra/media/figures`, en `.gitignore`) como `<sha256 16 hex>.svg` (idempotente, se
escribe antes de la transacción: a lo sumo queda un huérfano, nunca una ruta rota). La ruta se reescribe a
`${MEDIA_EXTERNAL_URL}/media/figures/<hash>.svg` (mismo patrón que la URL pública HLS en `content_url`). El importador
verifica que no quede ningún `figuras/` en `body_markdown`.
media-service: `GET /media/figures/:file` solo si `file` cumple `^[a-f0-9]{16}\.svg$`, `express.static` con
`index:false`, `Content-Type: image/svg+xml`, CSP `default-src 'none'; style-src 'unsafe-inline'`, `nosniff`.
docker-compose: bind `./infra/media/figures:/data/media/figures:ro` en media-service.
