VEREDICTO: APROBADO CON CAMBIOS (cambios ya aplicados en design.md, tasks.md y spec.md)
Profundidad: 5 — señal: `plan-piloto.json` es un dato que leerán el seed (CP4) y el importador (CP2).
Arq. software: CON CAMBIOS — un JSON validado como fuente única y el `.md` derivado es correcto; había que fijar la forma de cada respuesta de cursoapp antes de escribir.
Arq. solución: OK — sin dependencias nuevas; cursoapp por HTTP, local y sin tocar su repo; ~13 llamadas de IA.
Cambios exigidos (aplicados):
1. Sin `week_template` en el JSON: el mapeo de 16 semanas vive en `carreras-piloto/design.md` §3 (Simplicidad).
2. Sin `generate-course` ni `generate-lessons`: evita gráficos con datos inventados, imágenes genéricas y un segundo examen (Simplicidad, Producto).
3. La clase se lee como una sola pieza, con orden fijo y sin adelantar las clases 2–10; nivel y alcance van en `pillar.description` (Producto).
4. Detección de respaldo en cada respuesta usada, aborto si `_source` es `ollama`, y validación de forma, con prueba (Riesgo/QA).
5. Sin `--force` no se pisa una clase revisada; `CURSOAPP_URL` solo localhost; `Retry-After` y timeout (Riesgo/QA).
6. Validador con prueba negativa; se conserva `generate: true` (Riesgo/QA). Sin títulos de relleno (Producto).
Mayor riesgo y mitigación: errores matemáticos de la IA → se rehace cada cálculo y cada clave, y la corrección queda listada en el JSON.
Disidencia: Simplicidad pidió quitar `explain-objective`; se descarta porque `generate-pillar-deepdive` pide «2-4 frases» por acápite (`cursoapp/server.ts`, ruta en l. 1602) y `explain-objective` (l. 2679) es la única que desarrolla cada concepto con ejemplo: sin ella la clase no sería completa.
Reutilizar del registro: cursoapp (`registro/cursoapp.md`) por API.
