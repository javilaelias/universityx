## Tareas
- [x] 1. `infra/migrations/010-induction-courses.sql` + nota en docs/06-despliegue.md
- [x] 2. lms: `ensureInductionEnrollments`, `setCourseInduction`; llamarlos desde enrollments/dashboard; ruta admin
- [x] 3. lms: dashboard devuelve `is_induction` y ordena inducción primero
- [x] 4. web: proxy admin, botón en /admin, insignia/orden en dashboard, claves i18n ES/EN
- [x] 5. tests lms (Vitest) en verde
- [ ] 6. [manual] smoke en navegador con usuario nuevo tras aplicar 010 en la BD en uso

## Cierre
- Puerta de salida: `/code-review high` 10 hallazgos (4 corregidos: flag Redis anti-INSERT por consulta, invalidación `dashboard:*`, test del dashboard, try/finally del botón; 6 descartados: re-matrícula tras desmatricularse es intencional, sin filtro de rol, sin retroactivo por diseño, migración manual como 008/009, toggle off/on reinicia fecha, mapeo web tolerante); `/security-review` sin hallazgos; lms vitest 29/29, web tsc 0; modo degradado: Docker no responde, sin Nivel 2 en vivo (smoke manual en PENDIENTES-USUARIO).
