VEREDICTO: APROBADO CON CAMBIOS
Profundidad: 5 — [requiere concilio]; esquema de BD compartido y endpoint de admin (superficie de seguridad)
Arq. software: OK — función única en el repositorio de matrículas, reutilizada por dos controladores; cambio mínimo.
Arq. solución: OK — matricular en lms al consultar evita un contrato auth→lms y cabe en el stack actual; coste: un INSERT…SELECT por consulta.
Cambios exigidos: (1) endpoint admin con validación zod y UUID, solo `requireRole('admin')`; (2) la matrícula se hace antes del caché del dashboard e invalida `dashboard:<user>` si insertó; (3) un fallo del auto-matriculado no tumba el dashboard (se registra y sigue); (4) migración idempotente y documentada en docs/06-despliegue.md; (5) un curso no publicado no matricula; al publicarlo, los usuarios nuevos se matriculan en su próxima consulta.
Mayor riesgo y mitigación: matricular a usuarios existentes por error → condición `created_at >= induction_since` cubierta por test; un admin que desmarca deja matrículas hechas (aceptado, no se borran datos).
Lentes — Reutilización: usa `enrollments`/`enroll` y proxyAdmin existentes. Producto/UX: inducción fija arriba con insignia, suficiente para el MVP. Riesgo/QA: tests de lms (matrícula, no-retro, rol admin). Simplicidad: columna timestamp en vez de tabla + boolean. Seguridad: solo admin escribe; el proxy exige JSON y lista blanca de campos.
Reutilizar del registro: nada
