# Tareas — carreras-piloto (cambios del concilio aplicados)

Orden: P1 → P2 → **puerta (revisión del usuario de 1 curso)** → P3 → P4. Cada bloque es un ítem de cola con su commit.
Puerta de salida de cada bloque: `/code-review high` (Riesgo novedoso).

## P1 — modelo académico (lms)
- [x] 1.1 `infra/migrations/014-programs.sql` según `design.md` §1; reflejar en `docs/02-database-schema.sql`.
- [x] 1.2 Repositorio + controlador `program`; `GET /api/programs` y `GET /api/programs/:slug` (§2), estados `available|in_review|coming_soon`, `id` solo en `available`.
- [x] 1.3 `GET /courses/:id` devuelve `body_markdown` en los ítems.
- [x] 1.4 Vitest: solo carreras publicadas; malla agrupada por ciclo; un borrador no expone `id`; 404.

## P2 — importador cursoapp → LMS
- [x] 2.1 `src/scripts/import-cursoapp.ts` + npm `import:cursoapp` (§4); `CURSOAPP_*` comentadas en `.env.example`.
- [x] 2.2 Preflight `aiConfigured`; pausa 3,5 s y `Retry-After`; zod por respuesta; transacción única; `--replace`; `--remove`; invalidación de caché.
- [x] 2.3 Mapeo a 16 semanas (§3) con sílabo y proyecto por plantilla, parcial `attemptNumber:2`, final `attemptNumber:3`.
- [x] 2.4 Vitest con cursoapp simulado: 16 módulos y orden; quizzes con la opción correcta; aborta si `aiConfigured=false`; aborta sin `--replace`; error a mitad → nada escrito; `--remove` deja el curso en `coming_soon`; 429 con `Retry-After`.
- [x] 2.1–2.4 cerradas en `cp2-importador-cursoapp` (archivado; manda su design donde difiere de §3–§4).
- [ ] 2.5 Generar **Matemática Básica** en la pila aislada contra cursoapp local → `[manual]` el usuario revisa el curso (fila en `PENDIENTES-USUARIO.md`). Si no aprueba, se ajusta el mapeo antes de seguir.

## P3 — web
- [x] 3.1 `/programs` y `/programs/[slug]` + proxy; enlace en la navegación.
- [x] 3.2 Visor con `react-markdown` (sin HTML crudo); `adr/ADR-00N-react-markdown.md` de una línea.
- [x] 3.3 ES/EN, tema, reduce-motion; E2E: malla en ES y EN, claro/oscuro, los tres estados visibles.
- [x] 3.1–3.3 cerradas en `cp3-web-carreras` (archivado).

## P4 — datos del piloto
- [x] 4.1 `infra/seeds/plan-piloto.json` (§6 y §7) + script `seed:programs` idempotente por `slug`. Cerrada en `cp4-seed-programs` (archivado).
- [ ] 4.2 Si la puerta de 2.5 aprobó: generar los 3 cursos de especialidad (C5-1 de cada carrera) en la pila aislada.
- [ ] 4.3 BD de trabajo: `scripts/backup.sh`, 014 a mano, `seed:programs`, importar los 4 cursos, publicar las 3 carreras; los cursos quedan `in_review` (no se publican hasta el cambio de Android).
- [ ] 4.4 Humo en la pila aislada (ahí sí se publica 1 curso): alumno ve la malla, abre Matemática Básica y completa la semana 2.
