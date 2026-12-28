# Diseño — carreras-piloto (con los cambios del concilio aplicados)

## 1. Modelo académico (migración `infra/migrations/014-programs.sql`, idempotente, aditiva)

```sql
CREATE TABLE IF NOT EXISTS programs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug VARCHAR(120) UNIQUE NOT NULL,
  name VARCHAR(300) NOT NULL,              -- datos en ES en el piloto; columnas _en se agregan con el primer cliente EN
  description TEXT,
  certificate_title VARCHAR(300),          -- "Certificado de Programa en ..." (nunca "Ingeniero(a)": no es título oficial)
  terms SMALLINT NOT NULL DEFAULT 10 CHECK (terms BETWEEN 1 AND 14),
  is_published BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW(), updated_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE TABLE IF NOT EXISTS program_courses (
  program_id UUID NOT NULL REFERENCES programs(id) ON DELETE CASCADE,
  course_id  UUID NOT NULL REFERENCES courses(id)  ON DELETE RESTRICT,  -- CP1: /code-review; DELETE /courses/:id → 409
  term SMALLINT NOT NULL CHECK (term BETWEEN 1 AND 14),
  credits SMALLINT NOT NULL CHECK (credits BETWEEN 1 AND 10),   -- referenciales hasta medir horas reales
  area VARCHAR(20) NOT NULL CHECK (area IN ('general','base','specialty','elective','capstone')),
  position SMALLINT NOT NULL,
  PRIMARY KEY (program_id, course_id),
  UNIQUE (program_id, term, position)
);
ALTER TABLE content_items ADD COLUMN IF NOT EXISTS body_markdown TEXT;
ALTER TABLE courses ADD COLUMN IF NOT EXISTS source VARCHAR(40);   -- 'cursoapp' en importados: lo leen la reversa y la malla
```
- Un curso común (ciclos 1–4) es **una sola fila** de `courses` enlazada desde las 3 carreras.
- Los cursos del plan aún no generados existen como `courses` sin módulos y `is_published=false`.
- Fuera del piloto (cambios propios): prerrequisitos, ciclo de certificación progresiva, semanas por ciclo, columnas EN.

## 2. Endpoints de lectura (lms-service, públicos como `GET /courses`)
- `GET /api/programs` → carreras publicadas: `{id, slug, name, description, certificate_title, terms, total_credits}`.
- `GET /api/programs/:slug` → carrera + `terms: [{term, courses: [{title, credits, area, status, id?}]}]`, snake_case
  como el resto del LMS. `status`: `available` (publicado), `in_review` (tiene módulos, sin publicar) o `coming_soon`
  (sin módulos). **`id` solo va en `available`**: la malla no expone ids de borradores (hoy `GET /courses/:id` no
  filtra `is_published`, `course.controller.ts:68-93`; riesgo previo, anotado, fuera de este cambio).
- 404 si la carrera no existe o no está publicada. Sin rutas de escritura.
- CP1: en el detalle `terms` es el array de ciclos (1..N, vacíos incluidos) y el número va en `term_count`. Caché
  Redis bajo `programs:*`: quien escriba por SQL (importador, `seed:programs`) también invalida `programs:*`.

## 3. Curso de 16 semanas (mapeo cursoapp → LMS)
Origen de cada pieza (verificado en `D:\MV\cursoapp\server.ts`):
- Pilares: `POST /api/generate-pillars {centralTopic}` → 10 pilares con `journeyPillarId` (l. 840).
- Lección por pilar: `POST /api/generate-lessons {centralTopic, pillar}` (l. 1363); se toma la primera variación.
- Lectura: `POST /api/generate-pillar-deepdive` (l. 1602). Conclusiones: `POST /api/generate-pillar-conclusions
  {centralTopic, pillar, lesson, journeyPillarId}` (l. 1710).
- Quiz semanal: `POST /api/generate-pillar-quiz {attemptNumber:1}` (l. 1652; 3 preguntas con `correctOptionIndex`).
  Parcial y final usan **preguntas nuevas**: `attemptNumber:2` (pilares 1–6) y `attemptNumber:3` (pilares 1–10).
- Sílabo y enunciado del proyecto: **plantilla determinista del importador** (sin LLM) con el tema, los 10 títulos y
  objetivos de pilar y las conclusiones.

Semanas: 1 sílabo (`document`) · 2–7 pilares 1–6 (lectura + conclusiones como `document` con `body_markdown`, y
`quiz`) · 8 parcial (`quiz`) · 9–12 pilares 7–10 · 13–15 proyecto aplicado (`assignment`) · 16 final (`quiz`).
Nota vigesimal y pesos (30/20/25/25) quedan para el cambio de récord académico; el piloto usa `passing_score` 60 %.

## 4. Importador (P2)
- `services/lms-service/src/scripts/import-cursoapp.ts`; `npm run import:cursoapp -- --topic "<tema>" --slug <slug> [--replace]`.
  Un curso por corrida (los lotes, con un bucle de shell).
- **Instancia de cursoapp local** (`CURSOAPP_URL`, nunca la de Vercel ni la del VPS) con una **cuenta de servicio
  dedicada** (`CURSOAPP_SERVICE_EMAIL`/`_PASSWORD`, comentadas en `.env.example`, valor real `[manual]`); cookie solo en memoria.
- **Preflight:** `GET /api/health`; si `aiConfigured` es `false`, aborta antes de generar (cursoapp responde el fallback
  con la misma forma y sin marca, y `generate-pillars` lo persiste; la cuenta dedicada evita reusar journeys viejos).
- Pausa fija de 3,5 s entre llamadas (cursoapp: 20 req/min por IP, `server.ts:125`, el login cuenta) y ante 429
  respeta `Retry-After`. ~57 llamadas por curso (≈ 4 min).
- Valida cada respuesta con zod; todo se escribe en **una transacción** al final (si algo falla, no queda nada).
  Si el `slug` ya tiene módulos, aborta salvo `--replace`. Marca `courses.source='cursoapp'`. Nunca publica.
- Tras escribir, invalida en Redis `course:<id>` y `courses:list:*` (mismo helper `cacheInvalidate` de lms).
- **Reversa:** `npm run import:cursoapp -- --remove --slug <slug>` borra módulos e ítems de un curso con
  `source='cursoapp'` (la fila del curso queda, vuelve a `coming_soon`).

## 5. Web (P3)
- `web/src/app/(app)/programs/page.tsx` y `programs/[slug]/page.tsx` (malla por ciclo: curso, créditos, área,
  estado; `available` enlaza a `/courses/[id]`) + proxy en `web/src/app/api/` como los existentes.
- i18n de la UI en `web/src/lib/i18n.ts` (ES/EN), tokens de tema, transiciones < 300 ms, reduce-motion.
- Visor (`courses/[id]/page.tsx`): `body_markdown` con `react-markdown` (MIT, sin HTML crudo). ADR de una línea.
- Android no muestra `body_markdown`: **ningún curso importado se publica en la BD de trabajo** hasta el cambio de
  Android (fuera del piloto).

## 6. Datos del piloto (P4)
- Fuente única `infra/seeds/plan-piloto.json`: las 3 carreras, sus ~117 cursos (título, ciclo, créditos, área, slug)
  y la marca `generate: true` en los 4 del piloto. Un script `seed:programs` lo carga (idempotente por `slug`).
- Cursos a generar: **1 común** (Matemática Básica) **+ el primer curso de especialidad de cada carrera**.
  Puerta: primero solo Matemática Básica; el usuario la revisa; si aprueba, los otros 3.
- BD de trabajo: excepción a "sin seeds" escrita aquí — cambio aditivo e idempotente, `scripts/backup.sh` antes, 014
  aplicada a mano según `docs/06-despliegue.md`, todo probado antes en la pila aislada (`UX_PREFIX`).

## 7. Las 3 carreras y sus mallas (nombres de programa; el certificado dice "Certificado de Programa en …")
### 1. Ingeniería de Inteligencia Artificial para la Empresa (IAE)
IA aplicada a la empresa latinoamericana: pymes, banca, retail, agro, minería, logística.
Perfil de egreso: diseña, implanta y gobierna soluciones de IA (datos, modelos, agentes, ética y regulación LATAM).

### 2. Ingeniería Robótica y Automatización Industrial (IRA)
Robótica e Industria 4.0 para la industria latinoamericana: manufactura, minería, agroindustria, alimentos.
Perfil de egreso: diseña celdas robotizadas, automatiza plantas y mide el retorno de la automatización.

### 3. Ingeniería de Computación Cuántica y Seguridad Post-cuántica (ICQ)
Impacto de la computación cuántica en empresas e instituciones públicas: optimización, simulación,
criptografía post-cuántica, migración de sistemas del Estado.
Perfil de egreso: evalúa casos de uso cuánticos, programa en simuladores/hardware en la nube y dirige la
migración post-cuántica de una entidad.

---

## Estructura común (10 ciclos, ~210 créditos)

- Ciclos 1–2: **Estudios generales** (compartidos por las 3 carreras) — 12 cursos, ~40 créditos.
- Ciclos 3–4: **Base de ingeniería** (compartida) — 12 cursos, ~44 créditos.
- Ciclos 5–9: **Especialidad** — 6 cursos por ciclo, ~22 créditos por ciclo.
- Ciclo 10: **Titulación** — tesis/proyecto + prácticas preprofesionales.
- Certificación progresiva al cierre del ciclo 6 (opcional, pregunta 2).

### Ciclo 1 (común)
Matemática Básica · Comunicación y Redacción Académica · Introducción a la Ingeniería y la Tecnología ·
Pensamiento Lógico y Algorítmico · Realidad Nacional y Latinoamericana · Desarrollo Personal y Ética

### Ciclo 2 (común)
Cálculo Diferencial · Física I · Programación I (Python) · Álgebra Lineal · Metodología de la Investigación ·
Inglés Técnico I

### Ciclo 3 (base de ingeniería)
Cálculo Integral · Física II (Electricidad y Magnetismo) · Programación II (Estructuras de Datos) ·
Matemática Discreta · Economía para Ingenieros · Inglés Técnico II

### Ciclo 4 (base de ingeniería)
Ecuaciones Diferenciales · Probabilidad y Estadística · Bases de Datos · Algoritmos y Complejidad ·
Gestión de Proyectos · Ciberseguridad Fundamental

### Especialidad — IAE (ciclos 5–9)
- C5: Fundamentos de IA · Aprendizaje Automático I · Ingeniería de Datos · Optimización · Procesos de Negocio y ERP · Visualización de Datos
- C6: Aprendizaje Automático II · Aprendizaje Profundo · Procesamiento de Lenguaje Natural · Nube y MLOps · Analítica Empresarial · Taller de Integración I
- C7: Modelos de Lenguaje y Agentes de IA · Visión por Computadora · Sistemas de Recomendación · IA para Finanzas y Riesgo · Ética, Regulación y Gobierno de la IA en LATAM · Electivo I
- C8: IA para Cadena de Suministro y Agro · Transformación Digital de Pymes · Seguridad de Sistemas de IA · Arquitectura de Soluciones de IA · Seminario de Tesis I · Electivo II
- C9: Emprendimiento Tecnológico · Gestión del Cambio y Adopción de IA · Proyecto Integrador · Seminario de Tesis II · Electivo III · Prácticas Preprofesionales I

### Especialidad — IRA (ciclos 5–9)
- C5: Circuitos Eléctricos y Electrónicos · Mecánica para Ingenieros · Dibujo y Diseño Asistido (CAD) · Sistemas Digitales · Termodinámica Aplicada · Materiales Industriales
- C6: Control Automático · Microcontroladores y Sistemas Embebidos · Sensores y Actuadores · Cinemática de Robots · Neumática e Hidráulica · Taller de Integración I
- C7: Dinámica y Control de Robots · Controladores Lógicos (PLC) y SCADA · Visión Artificial Industrial · Manufactura Asistida (CAM/CNC) · IoT Industrial · Electivo I
- C8: Robótica Móvil y Autónoma · Robots Colaborativos y Celdas Robotizadas · Gemelos Digitales y Simulación · Seguridad Industrial y Normativa · Seminario de Tesis I · Electivo II
- C9: Automatización en Minería y Agroindustria · Evaluación Económica de la Automatización · Proyecto Integrador · Seminario de Tesis II · Electivo III · Prácticas Preprofesionales I

### Especialidad — ICQ (ciclos 5–9)
- C5: Física Moderna · Variable Compleja y Análisis de Fourier · Arquitectura de Computadoras · Criptografía Clásica · Investigación de Operaciones · Programación Científica
- C6: Mecánica Cuántica para Ingenieros · Información Cuántica I · Redes y Protocolos Seguros · Computación de Alto Rendimiento · Teoría de la Computación · Taller de Integración I
- C7: Información Cuántica II · Algoritmos Cuánticos · Programación Cuántica (Qiskit / Cirq) · Criptografía Post-cuántica · Optimización Cuántica y Recocido · Electivo I
- C8: Aprendizaje Automático Cuántico · Corrección de Errores y Hardware Cuántico · Migración Post-cuántica en el Estado y la Banca · Simulación Cuántica de Materiales y Química · Seminario de Tesis I · Electivo II
- C9: Estrategia Tecnológica y Política Pública Digital · Gestión de Riesgo Cuántico · Proyecto Integrador · Seminario de Tesis II · Electivo III · Prácticas Preprofesionales I

### Ciclo 10 (las 3)
Tesis / Trabajo de Suficiencia Profesional · Prácticas Preprofesionales II · Deontología Profesional

Conteo aproximado de cursos: 24 comunes + 30 por carrera × 3 + 3 de titulación = ~117 cursos distintos
