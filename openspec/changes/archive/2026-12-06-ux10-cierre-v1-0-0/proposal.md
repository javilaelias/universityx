Riesgo: mecánico — cierre de versión: verificación, docs y dos correcciones puntuales con patrón ya usado en el repo.

# UX10 — cierre v1.0.0

## Por qué
Cerrar la Propuesta A: CERO aislado, E2E completa en verde, smoke de las 19 rutas (ES/EN, claro/oscuro,
reduce-motion), notas de versión, ESTADO compactado, PENDIENTES depurado y `mv.json` en `v1_0` sin desarrollo.

## Qué cambia
- lms `GET /courses/:id`: middleware `optionalAuth` (verifica el Bearer si viene, HS256; si falta o es inválido sigue
  como anónimo). La ruta ya se documentaba «JWT opcional»; el contrato HTTP no cambia, solo `enrolled` deja de ser
  siempre `false` con sesión. Arregla `flujo-critico.spec.ts:28` (fallo previo registrado en UX9).
- E2E `i18n-tema.spec.ts`: el botón «Create ticket» se busca dentro del formulario (había 2 con el estado vacío).
- E2E nueva `smoke-rutas.spec.ts`: las 19 rutas en ES/EN × claro/oscuro con `reducedMotion: 'reduce'`.
- `docs/08-notas-v1.0.0.md`; `ESTADO_PROYECTO.md` compactado; `PENDIENTES-USUARIO.md` depurado; `mv.json`.
- Archivar `openspec/changes/plan-v1-0-0/`.

## Fuera de alcance
Lo listado en la cabecera de la cola (Android, SSO real, emails desde lms/credentials, auditoría admin…).

## Integración
Mismo repo, sin servicio ni dependencia nueva. Reuso: patrón `requireAuth` de lms, fixtures/helpers de `e2e/`,
receta de pila aislada `uxcero` de `docs/06-despliegue.md`.
