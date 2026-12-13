# Tareas

- [x] Generar el wrapper 8.9 desde la distribución oficial (sha256 verificado)
- [x] ci.yml: ./gradlew assembleDebug
- [x] assembleDebug local y actionlint en verde

## Cierre
Puerta de salida: `/code-review low`, 0 hallazgos. juvinqa APROBADO (`clean assembleDebug` 43/43, actionlint 1.7.7 limpio). Sin UI nueva; APK no probado en emulador/teléfono (`[manual]`). Job `android` de GitHub sin ejecutar hasta el push.

Arreglos necesarios para compilar (no estaban en el ítem): `gradle.properties` (`android.useAndroidX`), `xmlns:tools`, icono adaptativo provisional, `hilt-navigation-compose`, borrado de `LoginActivity.kt` (muerto).
