# Concilio — clase-1-amena

Riesgo: novedoso → 5 revisores (3 independientes, `general-purpose` sonnet, solo con rutas).

## Arquitecto
- *Arquitectura de software*: OK — no cambia esquema, `validateClass` ni `renderClass`
  (`scripts/generar-clase-cursoapp.mjs:62-97`); las figuras son Markdown estándar dentro de los textos
  existentes y el `.md` se sigue derivando del JSON con `--render`.
- *Arquitectura de solución*: OK — SVG a mano, sin dependencias ni servicios. El visor previsto usa
  `react-markdown` sin HTML crudo (`openspec/changes/carreras-piloto/design.md:77`), que muestra `<img>`:
  servir las figuras es trabajo de CP2, no de este cambio.

## Reutilización
OK — se reusan el formato de clase, `renderClass` y `seeds.test.mjs`. Para cuatro diagramas fijos no hay
librería que valga la dependencia (opción 1 descartada con motivo: un SVG es texto de ~40 líneas).

## Independientes
- Producto/UX: CON CAMBIOS — meta medible de brevedad, plantilla por acápite (situación → idea → figura →
  ejemplo), guía de estilo corta, aprobación visual del usuario antes de las otras 9.
- Riesgo/QA: CON CAMBIOS — comparar las 15 respuestas antes/después y las 11 correcciones; prueba de figuras
  con casos negativos y lista ampliada de prohibidos; `.md` sincronizado con `renderClass`; sin LaTeX;
  revisar SVG; nota de CP2 con CSP; reversa con `git revert`.
- Simplicidad: CON CAMBIOS — sacar del spec la obligación del importador; tarea para `source`/`review`;
  prueba sin dependencias; figuras con prefijo `clase-01-`.

## Cambios aplicados
1. Meta: textos al menos 20 % más cortos que hoy (medido en caracteres de los campos de texto), párrafos de 3
   frases como máximo, sin repetir en `content` lo que dicen los conceptos.
2. Plantilla por acápite y guía de estilo en `design.md`.
3. Tarea 1.6: el usuario aprueba la clase vista con sus figuras (vista previa del `.md`) antes de las otras 9.
4. Tarea 1.1 compara las 15 claves por texto de la opción correcta y coteja las 11 correcciones; resultado en
   el cierre. Tarea 1.1 incluye `source: "claude"` y la línea de `review`.
5. Prueba (1.3): exactamente las figuras esperadas, ruta `^figuras/clase-01-[a-z0-9-]+\.svg$`, alt no vacío,
   SVG sin `<script`, `on*=`, `foreignObject`, `<image`, `<!ENTITY`, `@import`, `url(` ni `href` que no
   empiece por `#`; XML bien formado; casos negativos sobre la función de chequeo; `.md` == `renderClass(json)`
   (CRLF normalizado); sin LaTeX (misma expresión `LATEX` del generador).
6. Spec: el requisito del importador sale del delta y pasa a la nota de CP2 (copiar figuras, reescribir rutas,
   prueba de que no quedan `figuras/`, servir SVG como imagen con CSP restrictiva).
7. Reversa: un commit único; `git revert <sha>` deja la clase anterior.

Disidencia: ninguna de fondo (cambios acogidos: Producto/UX, Riesgo/QA, Simplicidad); la más fuerte: las
pruebas previstas no detectaban respuestas cambiadas ni un `.md` desincronizado → cambios 4 y 5.

**Veredicto: APROBADO CON CAMBIOS** (aplicados en proposal, design, tasks y spec antes de codificar).

## Puerta de salida
`/code-review high`: 4 hallazgos, 4 corregidos, 0 descartados — términos «inverso aditivo/multiplicativo» sin
definir en la clase (agregados); chequeo de figuras sin `<`/`&` sueltos ni contenido tras `</svg>`, sin `xmlns`
obligatorio y con lista de prohibidos esquivable (reemplazado por lista de elementos y atributos permitidos,
con 15 casos negativos). Tests: `node --test infra/seeds/seeds.test.mjs` 9/9. Claves: 15/15 con la misma opción
correcta y opciones idénticas; texto −51 %. Sin UI tocada; figuras vistas a 360 px en fondo claro y oscuro.
juvinqa: RECHAZADO en la 1.ª pasada (valores con `url(` aceptados; dos «Ojo:» por acápite; texto de figuras < 14 px a
360 px) → corregido (valores con `url(`/`@import`/`javascript:` rechazados con casos negativos, un «Ojo:» por acápite,
texto 25–26 unidades) → **APROBADO CON NOTAS**; nota: falta la aprobación visual del usuario (1.6).
