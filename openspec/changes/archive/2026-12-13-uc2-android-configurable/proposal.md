Riesgo: mecánico — externaliza constantes y marca por propiedades de Gradle, sin tocar contratos.

## Why
Las URLs de los servicios y la marca del APK están fijas en el código: no se puede compilar para otra academia.

## What Changes
- Base URLs por `BuildConfig`: debug = `http://10.0.2.2:<puerto>`; release = HTTPS por `AUTH_BASE_URL`, `LMS_BASE_URL`,
  `SYNC_BASE_URL`, `NOTIFICATION_BASE_URL` (propiedad de Gradle o variable de entorno). Sin ellas, release falla.
- Cleartext solo en debug.
- Marca: `BRAND_NAME`, `BRAND_PRIMARY_COLOR` (mismos nombres que la web) y `BRAND_ANDROID_RES` (carpeta `res/` con el ícono).
  Sin valores, la app queda como hoy. Sin productFlavors.

Reutilización: source sets y `resValue` de AGP; validación de color igual a `web/src/lib/brand.ts`.
