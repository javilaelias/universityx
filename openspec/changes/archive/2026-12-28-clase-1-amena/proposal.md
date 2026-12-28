Riesgo: novedoso — dirección de contenido nueva (tono y figuras) que fija el modelo de las 1109 clases restantes y agrega figuras al dato que importa CP2.

# Clase 1 amena con diagramas (modelo para el resto del curso)

## Por qué

El usuario quiere el curso «muy didáctico y ameno». La clase 1 de Matemática Básica
(`infra/seeds/clases/matematica-basica/clase-01.json`), generada con cursoapp + Gemini y corregida a mano,
es correcta pero fría: definiciones largas, sin gancho y sin imágenes. Gemini además respondió con cuota
agotada, así que el usuario eligió (opción a1) que la reescriba Claude en esta sesión y que cursoapp quede
solo para el short.

## Qué cambia

- Se reescriben los textos de la clase 1 con tono cercano: gancho con una situación cotidiana, ejemplos
  del día a día (soles, temperaturas, pisos de un edificio), frases cortas y un cierre que conecta con la
  clase 2. Se conservan el título, los 4 acápites, la estructura del JSON y las 11 correcciones ya hechas.
- Se agregan 4 figuras SVG propias en `infra/seeds/clases/matematica-basica/figuras/`: conjuntos anidados,
  recta numérica y orden, distributiva como área y valor absoluto como distancia. Se citan desde el texto
  con Markdown `![texto alternativo](figuras/<archivo>.svg)`.
- Una prueba nueva en `infra/seeds/seeds.test.mjs`: toda figura citada existe, tiene texto alternativo y es
  un SVG sin contenido activo ni enlaces externos; el `.md` coincide con el JSON.
- `cola-trabajo.md`: CP2 debe copiar las figuras de la clase y reescribir sus rutas a una URL servida
  (el visor usa `react-markdown`, que muestra `<img>`).
- La clase sigue `in_review`; el campo `source` pasa a `claude` y `review` dice que es una reescritura.

## Fuera de alcance

- El short de la clase: lo genera cursoapp desde sus conclusiones guardadas, y para eso cursoapp necesita
  aceptar contenido ya escrito (pedido aparte a ese proyecto; esta sesión no toca `D:\MV\cursoapp`).
- Las otras 9 clases: se generan en tanda solo si el usuario aprueba este modelo.
- Cambiar `validateClass` / `renderClass` o el esquema de la clase.

## Integración

Es parte del mismo repo y del mismo cambio de carreras: no hay app nueva. Las figuras se dibujan a mano en
SVG (texto, sin dependencias); no hay librería que reusar para cuatro diagramas fijos.
