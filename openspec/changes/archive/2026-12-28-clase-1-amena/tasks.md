## 1. Clase 1 amena

- [x] 1.1 Reescribir los textos de `clase-01.json` según la guía de `design.md` (≥ 20 % menos texto), con `source: "claude"` y la línea de reescritura en `review`. Comparar antes/después las 15 claves por texto de la opción correcta y cotejar las 11 correcciones.
- [x] 1.2 Dibujar las 4 figuras `figuras/clase-01-*.svg` de `design.md` y citarlas con texto alternativo.
- [x] 1.3 Prueba en `infra/seeds/seeds.test.mjs`: figuras esperadas presentes, ruta, alt, XML y lista de prohibidos (con casos negativos); `.md` == `renderClass(json)`; sin LaTeX.
- [x] 1.4 Regenerar `clase-01.md` con `--render`.
- [x] 1.5 Nota en `cola-trabajo.md` (CP2): copiar figuras, reescribir rutas, probar que no quedan `figuras/`, servir SVG como imagen con CSP restrictiva.
- [ ] 1.6 [manual] El usuario aprueba la clase vista con sus figuras antes de generar las otras 9.
