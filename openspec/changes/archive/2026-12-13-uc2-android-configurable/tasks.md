# Tareas

- [x] URLs por BuildConfig y cleartext solo debug
- [x] Marca (nombre, color, ícono)
- [x] docs/07-marca.md
- [x] assembleDebug, assembleRelease y test en verde
- [ ] `[manual]` (UM5) Ver marca y login en emulador o teléfono

## Cierre
Puerta de salida: `/code-review low`, 0 hallazgos. juvinqa APROBADO (debug, test y release en verde; sin URLs release falla; nota menor: `BRAND_NAME` con `]]>` rompe el build). UI verificada solo por compilación y recursos del APK: no se manejó ningún flujo en dispositivo (marca, ES/EN × claro/oscuro `[manual]`, UM5); sin animaciones nuevas.
