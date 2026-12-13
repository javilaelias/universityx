Riesgo: mecánico — extraer textos a recursos y aplicar el esquema de color estándar de Material 3, sin tocar contratos ni datos.

# UC1b: Android en ES/EN y tema noche

## Por qué
La app tiene los textos fijos en el código (solo español) y `MaterialTheme` siempre claro.

## Qué cambia
- Textos visibles a `res/values/strings.xml` (ES, por defecto) y `res/values-en/strings.xml`.
- Errores propios de los ViewModel como `@StringRes`; nivel del curso traducido (antes mostraba `Beginner`).
- Tema claro/oscuro según el sistema (`isSystemInDarkTheme`).

Fuera de alcance: selector de idioma y toggle de tema dentro de la app (idioma y tema siguen al dispositivo).

## Reutilización
Recursos de Android y `lightColorScheme`/`darkColorScheme` de Material 3, ya en el proyecto. Sin dependencias nuevas.
