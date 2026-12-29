VEREDICTO: APROBADO CON CAMBIOS
Profundidad: 2 — `[requiere concilio]` sin señal de la tabla: devDependency de pruebas, patrón E2E Playwright ya usado, sin contrato HTTP, esquema ni seguridad.
Arq. software: OK — una spec más en `e2e/tests/` con los mismos helpers (`register`, `login`, `fixtures`); las correcciones son marcado/CSS local, sin componentes nuevos.
Arq. solución: OK — `@axe-core/playwright` (MPL-2.0, no AGPL) solo en el `package.json` de `e2e/`; no entra en la imagen de la web ni en servicios; CI ya hace `npm ci` en `e2e/`.
Cambios exigidos: (1) la spec falla solo con impacto `serious`/`critical` (los `moderate`/`minor` se listan en la salida, no rompen la CI con ruido); (2) `color-contrast` se evalúa en claro y oscuro; (3) NVDA y conexión lenta quedan como `[manual]`, no se simulan con promesas vacías; (4) no tocar textos i18n salvo claves nuevas en ES y EN.
Mayor riesgo y mitigación: corregir contraste cambiando colores de marca rompe la identidad white-label → solo se cambian grises neutros (`gray-400`→`gray-500/600`), nunca la paleta `brand-*`.
Riesgo/QA: puede fallar que la spec dependa de la pila viva (como todo el E2E); se verifica corriéndola contra la pila y con `tsc` en `web` y `e2e`. Reversa: revertir el commit.
Reutilizar del registro: helpers `register`/`login`/`uniqueStudent`, `COURSE_ID`/`QUIZ_ID` de `e2e/tests/helpers.ts`; patrón de tema de `tema-movimiento.spec.ts`.
Aclaración (implementación): para AA se usan tonos más oscuros de la misma paleta (`brand-700` en `.btn-primary`, enlaces y encabezado de `/verify`; `dark:brand-400`); los valores de la paleta `brand-*` y `BRAND_*` no cambian.
