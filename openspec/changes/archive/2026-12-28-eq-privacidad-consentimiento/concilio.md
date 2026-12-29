VEREDICTO: APROBADO CON CAMBIOS
Profundidad: 5 + lente seguridad — señal que la decidió: superficie de seguridad (endpoint expuesto de registro, datos personales) y esquema de BD nuevo; ítem `[requiere concilio]`.
Arq. software: OK — validación en el zod existente, constancia atómica en la sentencia que crea el usuario, tabla mínima con migración idempotente (patrón 013).
Arq. solución: OK — sin servicio ni dependencia nueva; módulo dentro de auth-service y la web; texto legal como borrador hasta revisión de abogado.
Reutilización: `validate` + zod, `query`, arranque idempotente de la 013 en `server.ts`, `useLang`/`i18n.ts`, `useBrand`, `helpers.register` de la E2E. Nada externo que reusar para un aviso y una tabla.
Producto/UX: CON CAMBIOS — aviso desplegable con canal ARCO, conservación, destinatarios (SMTP/FCM) y qué pasa si no acepta; `BRAND_NAME` no es necesariamente el responsable legal (a PENDIENTES); texto exacto ES/EN de cada versión en el repo.
Riesgo/QA: CON CAMBIOS — todos los tests de registro llevan los campos nuevos; la E2E verifica la fila en `privacy_consents`; reversa documentada; desplegar auth y web juntos.
Simplicidad: OK — sin IP/user-agent, sin endpoint ni página nueva.
Seguridad: CON CAMBIOS — meter `user_credentials` en la misma CTE (hoy un fallo deja cuenta sin contraseña); decidir `ON DELETE CASCADE`; procedimiento de brechas con roles y suplentes y evidencia a preservar, sin datos personales.
Cambios exigidos:
1. Aviso con `<details>`: canal ARCO, conservación, destinatarios, consecuencia de no aceptar; marcador de responsable legal.
2. Texto ES/EN del aviso v2026-12-28 copiado en `docs/legal/politica-privacidad.md`; comentario en ambos `privacy.ts`: si cambia el texto, sube la versión.
3. CTE única: users + user_credentials + privacy_consents.
4. Tests Vitest actualizados (201 con constancia, 409, política, 400 sin aceptar, 400 versión vieja); E2E: casilla en `helpers.register` y comprobación en BD de la constancia si hay acceso a BD desde la E2E.
5. `ON DELETE CASCADE` se mantiene y se documenta: desactivar conserva la constancia; borrar (cancelación ARCO) la elimina con los demás datos.
6. Reversa y despliegue conjunto en `docs/06-despliegue.md` (respaldo antes de 015; revertir código deja la tabla, sin DROP).
7. Procedimiento de brechas con roles y suplentes, evidencia a preservar, plantilla de registro.
8. PENDIENTES: abogado antes de abrir a clientes; responsable legal real; re-consentimiento de usuarios previos/SSO/admin.
Mayor riesgo y mitigación: web y auth desplegados por separado (400 en el registro) → mismo commit, despliegue conjunto y E2E del registro por la UI.
Disidencia: ninguna de fondo (cambios acogidos: Producto/UX, Riesgo/QA, Seguridad); la más fuerte: cuenta sin contraseña por inserts separados → cambio 3.
Reutilizar del registro: nada; del repo, lo listado en Reutilización.
