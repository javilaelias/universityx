VEREDICTO: APROBADO CON CAMBIOS
Profundidad: 5 + lente seguridad — señal que la decidió: plan externo (3a) que toca JWT, una API interna, la emisión de credenciales, el esquema de BD y la topología del compose.
Arq. software: CON CAMBIOS — UX7 apuntaba a la tabla equivocada y UX6 dependía de un arnés de tests que aún no existe; corregido en la cola.
Arq. solución: CON CAMBIOS — el aislamiento de UX9 no arrancaba en un clon limpio ni dejaba correr la E2E tal como estaba escrito; corregido en la cola.
Cambios exigidos: 14, todos aplicados en `cola-trabajo.md` (2026-12-04). Donde la cola y `universidadx.md` difieren, manda la cola.
Mayor riesgo y mitigación: perder datos de la BD de trabajo (UX9 quita `container_name` y parametriza volúmenes; `CERO.*` hace `down -v`; la 011 borra filas). Mitigación: default de volumen `ux_…` con conteo de filas antes y después, guarda que impide `down -v` sobre el volumen de trabajo, respaldo verificado antes de la 011 y un commit por ítem (`git revert`).
Disidencia: Riesgo/QA pidió que la 011 no borre ninguna fila de `badges`, porque `user_badges.badge_id` tiene `ON DELETE CASCADE` (`docs/02-database-schema.sql:202`). Se acoge en lo esencial: la 011 primero re-apunta y solo borra un `badges` duplicado si ya no lo referencia ningún `user_badges`.
Reutilizar del registro: nada externo. Del propio repo: `e2e/ci-env.sh` (genera los `.env` descartables de los servicios), el patrón Vitest de lms/auth, `scripts/backup.sh`, el diccionario `web/src/lib/i18n.ts`.

## Alcance aprobado

Plan `universidadx.md` (raíz del repo), ítems UX1–UX10, con los cambios de abajo. Un ítem se desvía, y vuelve a
concilio, si toca un contrato HTTP, un servicio o un stack fuera de lo que su bloque de la cola describe. UX2 usa su
propio `openspec/changes/visor-contenido-marcar-visto/concilio.md` (ya tiene veredicto; no se re-convoca).

## Verificado contra el código

- 19 `page.tsx` en `web/src/app`; usan `t` login, registro, recuperar, restablecer, admin, curso y dashboard (por componente). Coincide con el plan.
- `jwt.verify` sin `algorithms` en credentials, media, notification y sync; auth, lms y helpdesk ya lo fijan; ai (Python) ya fija `HS256` (`services/ai-service/app/auth.py:13`). Los 8 quedan cubiertos sin tocar ai.
- `/notifications/trigger` sin auth (`notification.routes.ts:8`); lo llaman `auth-service/.../password-reset.controller.ts:68` y `helpdesk-service/.../ticket.controller.ts:10`. Nadie más.
- `web` depende de `ai-service` (`docker-compose.yml:411`); las rutas `api/recommendations` y `api/dashboard` no tienen timeout hacia ai.
- `ThemeScript.tsx:7` y `app-context.tsx:40` caen a `light` sin preferencia; no hay ninguna regla `prefers-reduced-motion`.
- helpdesk y sync no tienen script `test` ni Vitest. La matriz `unit-tests` de `ci.yml` corre 4 servicios y deja fuera a notification, que sí tiene tests.
- Docker Compose v5.1.4 (cliente). El daemon no se consultó: M1 sigue pendiente.

## Imprecisiones del plan que se corrigen

1. **UX7, tabla equivocada.** `user_badges` ya tiene `UNIQUE(user_id, badge_id)` (`docs/02-database-schema.sql:208`). El duplicado usuario+curso nace porque `badges` no tiene UNIQUE por `course_id`: el `ON CONFLICT DO NOTHING` de `credential.controller.ts:47` nunca choca y dos reclamos simultáneos crean dos `badges` del mismo curso.
2. **"Migraciones 001–011".** No existe 001: es el esquema base `docs/02-database-schema.sql` más `infra/migrations/002`–`011` (`infra/init-db.sh`).
3. **UX9, clon limpio.** `JWT_SECRET` es obligatorio en los 7 servicios Node y no viene del compose: con `env_file` opcional los servicios no arrancan.
4. **UX9, puertos.** La E2E escribe en Postgres desde el host (`e2e/tests/helpers.ts:47`): el aislamiento no puede despublicar todo salvo web.
5. **UX2, aceptación.** `flujo-critico.spec.ts` sí llama `/api/progress` una vez, a propósito, para comprobar el 422 del quiz.
6. **UX3, paridad.** `i18n.ts:168` ya tipa `en` como `Record<keyof typeof es, string>`: la paridad de claves la da `tsc`.

## Cambios exigidos (aplicados en la cola)

1. Orden: UX8 va antes de UX6 (UX6 necesita el Vitest de sync). M1 va primero en el archivo.
2. UX1: timeout obligatorio hacia ai (`AbortSignal.timeout`) en las dos rutas del BFF.
3. UX1: sin `mem_limit` por servicio; el control de memoria se limita al build de `web` (build secuencial + `NODE_OPTIONS`). Un límite por servicio solo si `docker stats` señala a uno concreto.
4. UX1: `scripts/backup.sh` tolera que `mongodb` no esté levantado (perfil `ia`) y sigue saliendo con 0 si Postgres se respaldó.
5. UX2: la aceptación pasa a "la spec no usa `/api/progress` para completar contenido; queda solo el negativo del quiz (422)".
6. UX3: incluye `NotificationBell.tsx` (texto fijo en el Navbar). El test de paridad se cambia por `tsc` más una comprobación de valores vacíos.
7. UX4: control compacto compartido de idioma y tema en las páginas públicas (login, registro, recuperar, restablecer, `verify/[id]`, `offline`, `sso-complete`); hoy solo lo tiene el `Navbar` de `(app)/layout.tsx:12`.
8. UX5: una sola regla global `prefers-reduced-motion`; la "tabla de transiciones" pasa a una lista corta en el cierre.
9. UX6: `INTERNAL_SERVICE_TOKEN` en el `environment` del compose (default solo de desarrollo) para notification, auth y helpdesk, en `.env.example`, en `e2e/ci-env.sh` y con `:?` en staging. Comparación: SHA-256 de ambos valores y `timingSafeEqual`. Nunca se escribe en logs.
10. UX6: el test de "otro algoritmo" firma con HS512 y el mismo secreto (con RS256 el rechazo no prueba nada).
11. UX7: la 011 fusiona `badges` por curso (conserva el más antiguo), borra el `user_badges` más nuevo de cada par usuario+curso, re-apunta el resto, borra solo los `badges` que quedaron sin referencias y crea el índice único parcial `badges(course_id) WHERE course_id IS NOT NULL`. Emisión con `ON CONFLICT` en los dos INSERT, sin transacción. Se conserva el 409 "ya emitida".
12. UX7: el test de concurrencia corre contra un Postgres real descartable; con BD mockeada no prueba nada.
13. UX9: los `.env` del clon limpio los genera `e2e/ci-env.sh` (parametrizado), no plantillas nuevas. Puertos del host por variable con default igual al actual (sin `!override`); la prueba aislada publica web y Postgres en puertos libres.
14. UX9: `CERO.*` se niega a hacer `down -v` si el volumen resuelto es `ux_postgres_data`, salvo confirmación explícita del usuario; `CERO.ps1` se guarda en UTF-8 **con BOM** (PowerShell 5.1 lee UTF-8 sin BOM como ANSI).

## Descartado, con motivo

- Fusionar UX3 y UX4 (Simplicidad): son 12 páginas más componentes; un solo ítem no cabe en una iteración headless con su QA.
- Quitar del todo la lista de transiciones de UX5 (Simplicidad): el estándar de la fábrica fija topes de duración y la lista corta es la evidencia.

## Lente seguridad

- UX6 cierra una API interna sin auth publicada en el host (4003). El default de desarrollo del token es público por definición: staging lo exige con `:?` y el valor real lo carga el usuario (`[manual]`).
- UX7: los ids de las credenciales duplicadas que se borran dejan de resolver en `/verify/<id>`. Decisión del dueño (se conserva la más antigua); se documenta en `docs/06-despliegue.md`.
- UX1 y UX9 reducen superficie: pgAdmin y mongo-express quedan tras perfil y la prueba aislada publica solo dos puertos.
- Revisión ofensiva breve: con la superficie de hoy, cualquiera que alcance el 4003 encola correos a nombre de la plataforma (el `resetUrl` ya está acotado por `isAllowedResetUrl`). UX6 lo cierra.

## Revisores

- Arquitecto y Reutilización: escritos por la sesión antes de leer a los independientes.
- Producto/UX (independiente): CON CAMBIOS — cambios 2, 5, 6 y 7.
- Riesgo/QA (independiente): CON CAMBIOS — cambios 1, 4, 9, 11, 12 y 14.
- Simplicidad (independiente): CON CAMBIOS — cambios 1, 3, 6, 8, 11 y 13.
