# Diseño — clase-1-amena

## Guía de estilo (modelo para las 10 clases)
1. Tú, frases cortas, un párrafo = una idea, 3 frases como máximo.
2. Cada acápite sigue: situación cotidiana → idea → figura → ejemplo resuelto.
3. Ejemplos de Perú y del día a día: soles, temperaturas en Puno, pisos y sótanos, recetas, celulares.
4. La definición formal se dice una vez, en el concepto; `content` presenta, no repite.
5. Un «Ojo:» por acápite para el error típico (no más).
6. Notación en texto plano con símbolos Unicode; nada de LaTeX.
7. Práctica y evaluación también con situaciones reales; las respuestas y su razonamiento no cambian.
8. Cierre de la introducción con lo que el estudiante podrá hacer al terminar.

## Figuras
- `figuras/clase-01-conjuntos.svg` — ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ como óvalos anidados, con 𝕀 al lado de ℚ dentro de ℝ.
- `figuras/clase-01-recta.svg` — recta de -5 a 5 con -2 y 3 marcados y la distancia 5 entre ellos.
- `figuras/clase-01-distributiva.svg` — rectángulo 6 × (10 + 4) partido en 6 × 10 y 6 × 4.
- `figuras/clase-01-valor-absoluto.svg` — |-7| = 7 y |7| = 7 como flechas al cero.

Cada SVG: `viewBox` sin ancho fijo (escala a 360 px), fondo blanco redondeado propio (se lee igual en tema
oscuro), `<title>` y texto ≥ 14 px, colores con contraste AA sobre blanco.

## Medición
Caracteres sumados de `intro`, `sections[].content|concepts[].explanation|example|application` antes y
después; meta: −20 %.
