Riesgo: mecánico — contenido y su validador de datos, sin código de producto ni contrato de API (riesgo fijado por el ítem).

## Por qué
MB-SIL de la cola: falta el sílabo de Matemática Básica (semana 1) y fijar el formato de las piezas que no son clase
(parcial, proyecto, final).

## Qué cambia
- `infra/seeds/piezas.mjs`: formato, validador y `.md` derivado de las piezas no-clase.
- `clases/matematica-basica/silabo.json` + `silabo.md`, en `in_review`.
- `seeds.test.mjs`: valida toda pieza escrita.

Fuera de alcance: el importador sigue armando semanas 1, 8 y 13–16 con su plantilla; leer estas piezas es otro cambio.
La última frase del ítem («si MB-SIL no existe, se bloquea») es la de los ítems que dependen de este: no aplica aquí.
No se publica en la BD de trabajo ni se llama a cursoapp.
