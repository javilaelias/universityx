Riesgo: mecánico — wrapper estándar de Gradle y cambio de un paso de CI, sin tocar código ni contratos.

# UC1a: wrapper de Gradle y CI Android

## Por qué
`android/` solo versiona `gradle-wrapper.properties`: no hay forma de compilar sin un Gradle instalado aparte.

## Qué cambia
- Versionar `gradlew`, `gradlew.bat` y `gradle-wrapper.jar` (Gradle 8.9), con checksum verificado.
- Job `android` de `ci.yml`: `./gradlew assembleDebug`.
- Lo mínimo que haga falta para que `assembleDebug` compile (aceptación del ítem).

## Reutilización
`gradle wrapper` de la distribución oficial (Apache-2.0). Nada propio que escribir.
