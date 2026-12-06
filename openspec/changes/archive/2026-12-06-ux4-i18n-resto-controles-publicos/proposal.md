Riesgo: mecánico — estándar de fábrica ya aprobado (i18n ES/EN + tema); patrón `useLang().t` ya usado, sin contrato HTTP.

# UX4 — i18n del resto y controles en páginas públicas

Alcance: solo el ítem UX4 de `cola-trabajo.md`.

## Qué cambia
- Textos fijos en español → claves de `web/src/lib/i18n.ts` en: panel instructor (`instructor/page.tsx`,
  `courses/new`, `courses/[id]/edit`), `verify/[id]`, `offline` (+ `RetryButton`), `sso-complete` y el componente
  compartido `IntelligentDashboard`. Fechas con el idioma activo.
- `verify/[id]`: la página sigue siendo de servidor (fetch al servicio de credenciales igual); la vista pasa a un
  componente cliente `VerifyView` que traduce con `useLang`.
- Componente nuevo `PublicControls` (idioma + tema, mismos botones y títulos que el `Navbar`), fijo arriba a la
  derecha, en: `(auth)/layout.tsx` nuevo (login, registro, recuperar, restablecer, sso-complete), `verify/[id]` y
  `offline`. Mismo lugar en todas.
- E2E: la prueba de login cambia de idioma con el control (no escribe `localStorage`); prueba nueva de `/verify`
  sin sesión (idioma y tema desde la UI).

## Reutilización
Diccionario y contexto existentes (`i18n.ts`, `useLang`, `useTheme`). Sin librerías nuevas.

## Fuera de alcance
Textos que vienen del backend, metadata `<head>`, Android.

## Verificación
`npx tsc --noEmit` en `web` y `e2e`; `i18n-dict` (sin valores vacíos); grep sin literales en español en los archivos
tocados; E2E `i18n-tema` escrita (corrida en vivo en UX10 si la pila no está arriba).
