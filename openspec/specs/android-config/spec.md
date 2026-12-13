# android-config Specification

## Purpose
TBD - created by archiving change uc2-android-configurable. Update Purpose after archive.
## Requirements
### Requirement: Android configurable por build
El APK SHALL tomar las URLs de los servicios y la marca de propiedades de Gradle o variables de entorno.

#### Scenario: release sin URLs HTTPS
- **WHEN** se compila release y falta una de las cuatro URLs o no empieza con `https://`
- **THEN** el build falla nombrando la variable

#### Scenario: debug sin configuración
- **WHEN** se compila debug sin propiedades
- **THEN** usa `http://10.0.2.2:<puerto>` y la marca por defecto

