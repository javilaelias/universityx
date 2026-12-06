Riesgo: mecánico — estándar de fábrica ya aprobado (i18n ES/EN); patrón `useLang().t` ya usado en la web, sin contrato HTTP.

# UX3 — i18n de las páginas del alumno

Alcance: solo el ítem UX3 de `cola-trabajo.md`. Archivos: `web/src/app/(app)/courses/page.tsx`,
`courses/[id]/quiz/[quizId]/page.tsx`, `profile/page.tsx`, `tickets/page.tsx`, `tickets/[id]/page.tsx`,
`web/src/components/layout/NotificationBell.tsx`, `web/src/lib/i18n.ts`, `web/src/contexts/app-context.tsx`.

## Qué cambia
- Todos los textos fijos en español de esos archivos pasan a claves de `web/src/lib/i18n.ts` (ES fuente, EN paridad
  forzada por `tsc` vía `Record<keyof typeof es, string>`).
- `t(key, vars?)`: interpolación mínima `{n}` en `translate()` (parámetro opcional, compatible con los usos actuales).
- Fechas con `toLocaleDateString/TimeString` usando el idioma activo (`es`/`en`) en lugar de `'es'`/`'es-MX'` fijos.
- Default ES explícito: ya lo da `app-context` (`ux-lang` ausente → `es`, sin Accept-Language); se cubre en E2E.

## Reutilización
Diccionario y contexto existentes (`i18n.ts`, `useLang`). Sin librerías nuevas.

## Fuera de alcance
Textos que vienen del backend (títulos de cursos, mensajes de error del servicio), Android, otras pantallas.

## Verificación
`npx tsc --noEmit` en `web` y `e2e`; test de diccionario sin valores vacíos (Playwright sin navegador);
E2E `i18n-tema` ampliada a catálogo, perfil, tickets y detalle (corrida completa en UX10 si la pila no está arriba).
