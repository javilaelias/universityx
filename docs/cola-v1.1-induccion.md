# Cola de trabajo — UniversidadX

<!-- CONTRATO DE CIERRE — lo lee run-rollout.ps1 con un regex, no es decorativo.
     El ítem nace `- [ ]`. Al cerrarse, la MISMA línea pasa a `- [x]` con el resumen del cierre
     (cambiar `- [ ]` por `- [x]`, el mismo tachado de proyectos/_pendiente-sync-estado.md).
     NO borres el checkbox, NO reescribas el ítem como prosa (un `- **MB6 …** — CERRADO` rompe
     el archivo) y NO lo muevas de sección. Si el detalle no entra en una línea, dejalo
     INDENTADO debajo del ítem; la narrativa larga va a ESTADO_PROYECTO.md, no acá.
     Por qué: el driver decide si la iteración avanzó contando `- [x]` y `- [ ]` al inicio de
     línea. Un ítem cerrado en prosa es, para el driver, un ítem que NO se cerró.  -->

Versión objetivo: **v1.1 "Inducción de personal nuevo"** (2026-10-29). Ámbito **institucional** (decidido por el
usuario el 2026-10-29; antes comercial). Meta: que un trabajador nuevo entre, vea su curso de inducción fijo en
el dashboard, recorra el contenido (videos, documentos y enlaces, incluidos cursos de cursoapp) y llegue al
100 % y al certificado desde la UI, sin usar `/api/progress` a mano. La cola v1.0 está en el historial de git.

Reglas del proyecto para todos los ítems:
- Concilio por ítem antes de codificar (no hay pasada única). `[requiere concilio]` = profundidad 5;
  el resto, 2 revisores (Reutilización + Riesgo/QA).
- Puerta de salida: mecánico → `/code-review low`; `[requiere concilio]` → `/code-review high`;
  auth, secretos, API expuesta, redirecciones o subida de archivos → además `/security-review`.
- Todo ítem que toque UI web respeta i18n ES/EN (default ES) y tema claro/oscuro ya existentes; la pantalla
  tocada queda con sus textos en los archivos de locale. QA incluye smoke ES/EN + tema.
- Reutilizar antes de escribir: `POST /progress` y `GET /courses/:courseId/progress` de lms-service, la subida
  de video a media-service (HLS) y el campo `content_url` que ya edita el instructor
  (`web/src/app/(app)/instructor/courses/[id]/edit/page.tsx`). Librerías OSS, no AGPL.
- Institucional: sin datos personales reales en esta PC (solo usuarios y cursos de prueba). Nunca commitear
  secretos ni `.env`; los tests existentes (Vitest, Playwright) quedan en verde.
- cursoapp vive en otro repo y no se toca desde esta cola: aquí solo se enlaza por URL. La URL real (servidor
  del MEF) no se alcanza desde esta PC; se prueba con cualquier URL https y la prueba real queda `[manual]`.

- [ ] 1. Visor de contenido y "marcar como visto": en la página del curso, cada ítem se abre en un visor según su `type` — `video` reproduce el HLS de media-service (reutilizar el reproductor si ya hay uno en la web; si no, hls.js), `document` muestra o abre `content_url`, y un enlace externo (por ejemplo un curso de cursoapp) se abre en pestaña nueva solo si es http/https, con `rel="noopener noreferrer"`. Botón "Marcar como visto" (y fin de video) llama a `POST /progress`; el avance del curso se refresca y al 100 % aparece el certificado. Página de curso con i18n ES/EN y tema. Mecánico (concilio 2), `/code-review low`; `/security-review` solo si agrega una redirección del lado servidor.
      Evidencia: E2E que llega al 100 % desde la UI (sin llamar `/api/progress` directo) y smoke ES/EN + tema.
      `[manual]` abrir un curso real de cursoapp del servidor del MEF desde AIO-1090 → fila en PENDIENTES-USUARIO.md.
- [x] 2. Curso de inducción con matrícula automática [requiere concilio]: el admin marca uno o más cursos como "inducción" en `/admin` (migración 010, manual en BD existente como 008/009); todo usuario nuevo queda matriculado en los cursos de inducción publicados, y el dashboard muestra la inducción fija arriba hasta completarla. El concilio decide dónde se matricula: preferir que lms-service lo haga al consultar las matrículas del usuario (sin contrato nuevo entre servicios) antes que una llamada de auth-service a lms. Sin barrido retroactivo de usuarios existentes salvo que el concilio lo pida. `/code-review high` + `/security-review` (endpoints de admin). - cerrado 2026-10-30: Curso de inducción con matrícula automática: migración 010 (`courses.induction_since`), `PATCH /api/admin/courses/:id/induction` (solo admin), matrícula en lms al consultar `/enrollments` y `/dashboard` solo para usuarios creados tras marcar el curso, inducción fija arriba con insignia, botón en `/admin` ES/EN; concilio 5, `/code-review high` (4 corregidos, 6 descartados), `/security-review` sin hallazgos, juvinqa APROBADO; modo degradado sin Nivel 2 en vivo (Docker no responde), smoke manual en PENDIENTES-USUARIO.
      Evidencia: usuario nuevo de prueba → ve la inducción en el dashboard sin matricularse a mano; tests de lms en verde.
      cd services/lms-service && npx vitest run → Test Files 4 passed, Tests 29 passed (29)
      cd web && npx tsc --noEmit → exit 0
      Evidencia en vivo (usuario nuevo en el dashboard) pendiente [manual]: Docker no respondía; cubierto por test `GET /api/dashboard` que verifica el INSERT de matrícula antes de consultar.
