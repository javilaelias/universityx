# Diseño

## Formato de `plan-piloto.json`
- Las 16 semanas no van en el archivo: el mapeo es el de `carreras-piloto/design.md` §3 (clases 1–10 = semanas 2–7 y 9–12).
- `programs[]`: `slug, name, description, certificate_title, terms, courses[{slug, term, position, credits, area}]`.
- `courses[]`: `slug, title, classes[10]` (títulos) y `generate: true` en los 4 del piloto. Un curso común es UNA
  entrada enlazada desde las 3 carreras.
- Electivos con tema concreto. Seminario de Tesis I y II, Prácticas I y las 3 de ciclo 10 son comunes a las 3
  carreras: el total baja de ~117 a 111 cursos distintos (menos contenido que generar tres veces).

`infra/seeds/plan-piloto.mjs` valida el JSON (10 clases por curso, slugs, posiciones, referencias, y áreas y créditos
dentro de los CHECK de la migración 014) y escribe `docs/10-malla-carreras.md`. Sin dependencias.

## Clase completa con cursoapp (solo localhost)
`scripts/generar-clase-cursoapp.mjs --course <slug> --class <n> [--force | --render]`; cuenta de servicio por
`CURSOAPP_SERVICE_EMAIL` y `CURSOAPP_SERVICE_PASSWORD` (solo entorno, nunca en disco).
1. `GET /api/health`: si `aiConfigured` es falso, aborta. Login.
2. `generate-pillars {centralTopic}` solo para obtener un `journeyPillarId` propio (lo exige `generate-pillar-conclusions`,
   `cursoapp/server.ts:1710`); sus títulos no se usan. Las demás llamadas llevan NUESTRO `pillar {title, description}`,
   con nivel, alcance, las otras clases del curso (para no adelantarlas) y notación en texto plano.
3. `generate-pillar-deepdive` da la introducción y los acápites; por cada acápite, `explain-objective` (desarrollo con
   ejemplos) y `generate-objective-quiz` (práctica); `generate-pillar-quiz` es la evaluación y
   `generate-pillar-conclusions` el cierre.
4. El respaldo de cursoapp no se marca: se detecta por sus frases fijas. Con respaldo, `_source: ollama` o forma
   inválida, sale con código 1 sin escribir. Ante 429 respeta `Retry-After`; timeout por llamada.
5. Escribe `clase-NN.json` (`status: "in_review"`, `review: []`) y `clase-NN.md`: objetivos, introducción, acápites con
   ejemplos y práctica, evaluación, ideas clave, soluciones. `--render` rehace solo el `.md` tras corregir el JSON.

Se descartó el modo documento (`sourceText`): obliga a que TODO salga del texto pegado, y un temario no trae contenido.

## Efecto en CP2 y CP4
CP2 usa las clases del plan como pilares y los pasos 2–4 de arriba; CP4 carga este JSON, no lo crea.

## Reversa
Solo archivos nuevos: `git revert`. No toca la BD de UniversidadX. En cursoapp local queda una cuenta y un journey.
