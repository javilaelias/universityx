# Concilio 2 — mb-sil-silabo
- Reutilización: forma de pregunta y `LATEX` de `generar-clase-cursoapp.mjs`, títulos de `plan-piloto.json`, acápites de las clases 1–10, reglas de evaluación del importador. Nuevo solo `piezas.mjs`.
- Riesgo/QA: sílabo que promete notas que la plataforma no calcula (sin pesos: 60 % por evaluación, como el importador), bibliografía inventada (solo obras conocidas, nota en `review`), formato que no sirva a PAR/PRO/FIN (se ajusta a `quiz` y `assignment` del LMS). Verificación: `node --test infra/seeds/seeds.test.mjs`.
- Arq. software: OK — módulo de datos junto a `plan-piloto.mjs` y `figuras.mjs`, sin código de producto.
- Arq. solución: OK — usa las formas que el importador ya consume; no cambia el LMS.

VEREDICTO: APROBADO
