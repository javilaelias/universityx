VEREDICTO: APROBADO
Profundidad: 2 (mecánico). No se usa el atajo pre-aprobado: el ítem toca lms (fuera de lo que describe su bloque), aunque sin cambiar contrato.
Reutilización: OK — `optionalAuth` copia `requireAuth` (mismo `jwt.verify` HS256); smoke con `fixtures`/`helpers` de e2e; pila aislada con la receta `uxcero` de UX9. Nada externo.
Riesgo/QA: OK — riesgo: que un token inválido en `GET /courses/:id` dé 401 y rompa el catálogo público → `optionalAuth` nunca corta, solo omite `req.user`; Vitest cubre sin token, token válido y token inválido. Riesgo de datos: la E2E y CERO corren solo sobre `uxcero` (BD de trabajo detenida, nunca `down -v`). Verificación: Vitest lms, `tsc` web, E2E completa sobre la pila aislada.
Arq. software: OK — middleware en el mismo archivo que `requireAuth`, sin estado nuevo.
Arq. solución: OK — sin servicio, puerto ni dependencia nueva; contrato HTTP idéntico.
Addendum (implementación): el smoke de 19 rutas halló que «Editar curso» del instructor se rompía (`setCourse(data)` con el BFF que responde `{ course }`); fix de una línea en la página, mismo riesgo mecánico, sin cambio de contrato. Arq. software y solución siguen OK.
