VEREDICTO: APROBADO CON CAMBIOS
Profundidad: 5 + lente seguridad — señal que la decidió: servido de archivos (figuras SVG por ruta pública) y dato compartido (esquema del LMS).
Arq. software: CON CAMBIOS — importador en `src/scripts` con `import()` de ruta calculada (tsc no resuelve ni compila los `.mjs`; el build y `rootDir` no cambian); Redis se conecta y cierra explícitamente.
Arq. solución: OK — reusa media-service (ya sirve HLS público desde su volumen) con bind de solo lectura; sin migración nueva ni servicio nuevo.
Producto/UX (independiente): CON CAMBIOS — selección determinista y disjunta de la práctica para parcial y final; guardar `explanation`; la salida lista las clases aún `in_review`.
Riesgo/QA (independiente): CON CAMBIOS — `--replace` solo con `source='cursoapp'`; `--replace`/`--remove` abortan si hay progreso, descargas o intentos; figuras validadas en todos los campos y rutas resueltas desde el script; turnos de 3,5 s serializados y el 429 con contador propio; escenarios de spec que faltaban.
Simplicidad (independiente): CON CAMBIOS — quitar `style-src 'unsafe-inline'`. Descartado: la cola lo fija literal (`default-src 'none'; style-src 'unsafe-inline'`) y la lista blanca SVG no admite `style`, así que no abre nada.
Seguridad (lente): OK con los cambios — nombre por hash con regex estricta (sin traversal), `index:false`, `nosniff`, CSP propia de la ruta, lista blanca SVG antes de copiar, cursoapp solo localhost (ya en el generador), credenciales solo por entorno.
Cambios exigidos:
1. Parcial = `practice[0]` de los acápites 1 y 2 de las clases 1–6; final = `practice[0]` del acápite 3 de las clases 1–10. Se guarda `explanation`.
2. `--replace` exige `source='cursoapp'`; `--replace` y `--remove` abortan si hay filas en `progress`, `offline_downloads` o `quiz_attempts` de los ítems del curso, o si está publicado.
3. Figuras: una cita fuera de lectura/ideas clave aborta; ninguna `figuras/` en lo escrito; rutas resueltas desde el archivo del script.
4. Generador: reserva de turno serializada (3,5 s) y reintento por 429 independiente del de forma.
5. Spec: escenarios de `--remove`, sin IA, 429 y figura inválida.
Mayor riesgo y mitigación: borrar progreso real con `--replace`/`--remove` → guardas del cambio 2, probadas en Vitest.
Disidencia: ninguna de fondo (cambios acogidos: Producto/UX, Riesgo/QA); la más fuerte: «el importador en src/ rompe tsc y la imagen» → refutada (no hay import estático fuera de `rootDir`; `import()` con ruta calculada) y cambio en Arq. software.
Reutilizar del registro: generador `scripts/generar-clase-cursoapp.mjs`, validador SVG de `infra/seeds/seeds.test.mjs:79-131`, `withTransaction` (`lms-service/src/db/postgres.ts`), `cacheInvalidate`, servido estático de `media-service/src/app.ts:24`.
