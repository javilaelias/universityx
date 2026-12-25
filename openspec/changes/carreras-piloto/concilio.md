VEREDICTO: APROBADO CON CAMBIOS (cambios ya aplicados en proposal.md, design.md, tasks.md y spec.md)
Profundidad: 5 + lentes IA y planificación — señal que la decidió: esquema de BD nuevo y contrato entre dos proyectos (UniversidadX consume la API de cursoapp); varias fases con una puerta de revisión humana.
Arq. software: CON CAMBIOS — el enfoque (tablas aditivas en lms, curso común = una fila, CLI que escribe en una transacción) es sólido, pero el diseño omitía que `generate-pillar-conclusions` exige `lesson` + `journeyPillarId` (`cursoapp/server.ts:1710-1718`) y que `generate-lessons` (l. 1363) es un paso obligatorio; además el LMS cachea en Redis y el importador escribe por SQL.
Arq. solución: OK — mismo stack (Node/TS + PostgreSQL), cursoapp se reutiliza por su API HTTP sin tocar su repo; costo acotado a ~57 llamadas por curso y 4 cursos en el piloto; `aiConfigured` de `/api/health` (`server.ts:2880`) permite el preflight.
Cambios exigidos (aplicados):
1. Piloto de 4 cursos, no 15, con puerta: primero Matemática Básica revisada por el usuario (Producto, Simplicidad).
2. Fallback de cursoapp indetectable en la respuesta: preflight `aiConfigured` + cuenta de servicio dedicada + instancia local (Riesgo/QA, Producto).
3. Parcial y final con preguntas nuevas (`attemptNumber` 2 y 3); sílabo y proyecto por plantilla determinista; paso `generate-lessons` (Producto, Riesgo/QA, Arquitecto).
4. Pausa fija de 3,5 s y respeto de `Retry-After` (20 req/min por IP, `server.ts:125`) (Riesgo/QA).
5. Malla con estados `available|in_review|coming_soon` y sin `id` de borradores: `GET /courses/:id` no filtra `is_published` (`course.controller.ts:68-93`, riesgo previo anotado) (Producto, Riesgo/QA).
6. Invalidación de `course:<id>` y `courses:list:*`; `--remove` como reversa con test (Riesgo/QA).
7. Fuera: prerrequisitos, `progressive_cert_term`, `weeks_per_term`, columnas EN de datos, `source_ref`, `--plan` (Simplicidad).
8. Certificado «Certificado de Programa en …», nunca «Ingeniero(a)»; créditos referenciales (Producto).
9. BD de trabajo: excepción escrita (aditivo, idempotente, backup previo, 014 a mano, pila aislada primero); cursos importados no se publican ahí hasta que Android muestre `body_markdown` (Riesgo/QA).
Mayor riesgo y mitigación: contenido de IA delgado para una semana universitaria (la profundización son pocos párrafos por pilar) → la puerta de 2.5 decide con un curso real antes de gastar en los demás; si no alcanza, se ajusta el mapeo (más secciones por semana) antes de P4.
Disidencia: Simplicidad pidió quitar la pausa configurable; se acoge a medias: deja de ser configurable pero la pausa queda fija, porque el límite de 20 req/min por IP de cursoapp es real (`server.ts:125-135`) y sin pausa el importador cae en 429.
Lente IA: sin prompts propios; todo pasa por cursoapp (Gemini). Costo ≈ 230 llamadas en el piloto; sin IA, aborta (no publica contenido genérico).
Lente planificación: P1 → P2 → puerta → P3 → P4; P3 puede ir en paralelo a la puerta. Ningún bloque toca cursoapp.
Reutilizar del registro: cursoapp (`registro/cursoapp.md`) por API; `cacheInvalidate` y patrón de repositorios de lms; patrón de pila aislada `UX_PREFIX`/`CERO`; `scripts/backup.sh`.
