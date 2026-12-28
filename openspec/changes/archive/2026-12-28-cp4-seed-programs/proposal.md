Riesgo: novedoso — primera carga de datos del piloto con un script que escribe carreras, cursos y mallas por SQL; pensado para correr después en la BD de trabajo.

# CP4 — `seed:programs`: datos del piloto (tarea 4.1 de `carreras-piloto`)

## Por qué
`infra/seeds/plan-piloto.json` (3 carreras, 111 cursos, validado por `infra/seeds/plan-piloto.mjs`) ya existe, pero
no está en la BD: la web `/programs` (CP3) no tiene carreras reales que mostrar.

## Qué cambia
- `services/lms-service/src/scripts/seed-programs.ts` + npm `seed:programs` (patrón del importador de CP2: tsx,
  `withTransaction`, `cacheInvalidate`, `require()` del `.mjs` del repo).
- Valida el plan con `validatePlan` de `plan-piloto.mjs` antes de tocar la BD (un plan inválido no escribe nada).
- Una transacción, idempotente por `slug`:
  - cursos: `INSERT … ON CONFLICT (slug) DO NOTHING`, en borrador (`is_published=false`); un curso existente no se
    toca (ni título, ni estado, ni módulos importados);
  - carreras: upsert por `slug` (nombre, descripción, título del certificado, ciclos); `is_published` solo cambia
    con `--publish` (sin la bandera, una carrera nueva nace sin publicar y una existente conserva su estado);
  - malla: por carrera se borran sus filas de `program_courses` y se reinsertan desde el plan (sigue al JSON si
    cambia el orden o se quita un curso; nunca borra cursos).
- Invalida `programs:*` y `courses:list:*` (design §2: quien escribe por SQL invalida).
- Se corre en la pila aislada (`uxcero`) dos veces y con `--publish`.

## Fuera de alcance
Generar cursos (2.5, 4.2) y la BD de trabajo (4.3): `[manual]` del usuario (UCP1–UCP2). Columnas EN de carreras.
