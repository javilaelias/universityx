Riesgo: seguridad — el ítem venía como novedoso, pero sirve archivos (figuras SVG) por una ruta pública: sube a seguridad.

# CP2 — importador cursoapp → LMS

## Por qué
Tarea P2 de `carreras-piloto` (2.1–2.4). Las carreras ya tienen malla (CP1) y clases en `infra/seeds/plan-piloto.json`
(`malla-clases-piloto`). Falta llevar un curso completo de 16 semanas a la BD del LMS sin cargarlo a mano.

## Qué cambia
- `services/lms-service/src/scripts/import-cursoapp.ts` + `npm run import:cursoapp` (tsx):
  `--slug <curso del plan> [--replace]` o `--remove --slug <curso>`.
- Las 10 clases salen de `plan-piloto.json`. Una clase con `infra/seeds/clases/<curso>/clase-NN.json` se importa de
  ahí; si falta, se genera con el generador ya existente (`scripts/generar-clase-cursoapp.mjs`, que la deja en ese
  mismo directorio para revisión) y luego se importa.
- Preflight `aiConfigured` (solo si falta alguna clase), pausa 3,5 s entre llamadas a cursoapp y `Retry-After`,
  zod sobre cada clase, una transacción, `--replace`, `--remove`, invalidación de caché, mapeo a 16 semanas.
- Figuras: las `![alt](figuras/…svg)` de una clase se validan (lista blanca SVG), se copian con nombre por hash a
  `infra/media/figures/` y se reescriben a `${MEDIA_EXTERNAL_URL}/media/figures/<hash>.svg`. media-service las sirve
  (`image/svg+xml`, CSP `default-src 'none'; style-src 'unsafe-inline'`, `nosniff`) desde un bind de solo lectura.
- `.env.example`: `CURSOAPP_*` comentadas.

## Fuera
Generar Matemática Básica en la pila aislada y la revisión del usuario (2.5, `[manual]`); web (P3); `seed:programs` y
BD de trabajo (P4); `docker-compose.staging.yml` (las figuras en staging llegan con P4); tocar `D:\MV\cursoapp`.

## Integración
Módulo de UniversidadX (mismo veredicto que `carreras-piloto`). Reusa el generador, el validador SVG de
`seeds.test.mjs`, `withTransaction`/`cacheInvalidate` del LMS y el servido estático de media-service.
