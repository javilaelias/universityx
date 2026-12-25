Riesgo: novedoso — esquema académico nuevo en el LMS (carreras, planes, créditos) e integración con otro proyecto (cursoapp) que genera el contenido con IA.

# Carreras de UniversidadX — piloto

## Por qué
El usuario quiere 3 carreras de ingeniería con formato universitario peruano (10 ciclos, cursos de 16 semanas),
con los cursos generados por cursoapp e importados al LMS. Hoy el LMS solo conoce cursos sueltos: no hay carrera,
plan de estudios, ciclo, crédito ni prerrequisito, y cursoapp solo se enlaza por URL.

Decisiones del usuario (2026-12-25):
- Certificados propios, sin validez oficial SUNEDU; sí habrá certificación progresiva a mitad de carrera.
- Modalidad 100 % virtual; el avatar-profesor de cursoapp es el docente principal.
- Piloto antes de generar los ~117 cursos.
- Los cursos se importan al LMS (funcionan offline en Android), no se enlazan.
- El modelo académico es parte del núcleo white-label (sirve a cualquier cliente) y UniversidadX es su primer uso.

Defaults tomados sin pregunta (se pueden cambiar): semestre de 16 semanas (dicho por el usuario como el caso real);
contenido en español (cursoapp genera en ES) e interfaz ES/EN; un curso importado queda **sin publicar** hasta que
un admin lo revisa y publica (revisión humana del contenido de IA).

## Veredicto de integración
Módulo de UniversidadX, no app separada: carreras y cursos son del mismo dominio (LMS) y reutilizan matrícula,
progreso, quizzes, certificados y offline. cursoapp se reutiliza tal cual por su API HTTP, sin cambiar su repo.

## Qué cambia (piloto)
- **P1 modelo académico:** migración 014 con `programs` y `program_courses` (ciclo, créditos, área);
  `content_items.body_markdown` para lecturas importadas. Endpoints de lectura en lms.
- **P2 importador cursoapp → LMS:** CLI en lms-service que entra a cursoapp con una cuenta de servicio, genera los
  10 pilares de un tema y los mapea a un curso de 16 semanas (módulo = semana), sin publicar e idempotente.
- **P3 web:** catálogo `/programs` y malla curricular `/programs/[slug]` (ES/EN, tema, reduce-motion); el visor
  de curso muestra `body_markdown`.
- **P4 datos del piloto:** las 3 carreras y su plan completo (cursos aún sin generar como filas en borrador), y
  generación real de 4 cursos: Matemática Básica (común) y, si el usuario la aprueba, el primer curso de
  especialidad de cada carrera.

Nombre del certificado: «Certificado de Programa en …», nunca «Ingeniero(a)»: sin licencia SUNEDU no es título.

## Fuera del piloto
Generación de los ~113 cursos restantes; prerrequisitos; publicar cursos importados en la BD de trabajo (espera a Android); emisión de la certificación progresiva (badge al cierre del ciclo 6);
nota vigesimal y récord académico; Android de carreras (sigue viendo los cursos como hoy); bloques de 8 semanas.
Cada uno será un cambio propio después del piloto.

Detalle de las mallas: `design.md`.
