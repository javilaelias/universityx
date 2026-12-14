plugins {
    alias(libs.plugins.android.application)
    alias(libs.plugins.kotlin.android)
    id("com.google.devtools.ksp")
    id("com.google.dagger.hilt.android")
    id("org.jetbrains.kotlin.plugin.compose")
}

// Push FCM: el plugin solo se aplica si está app/google-services.json (propio de cada despliegue, no se
// versiona). Sin él, Firebase no se inicializa y la app funciona sin push.
if (file("google-services.json").exists()) apply(plugin = "com.google.gms.google-services")

// Configuración por despliegue: -PNOMBRE=valor, gradle.properties o variable de entorno.
fun setting(name: String): String =
    providers.gradleProperty(name).orElse(providers.environmentVariable(name)).getOrElse("").trim()

// Valor para resValue: aapt trata aparte \ ' " y un @ o ? inicial.
fun resString(value: String): String =
    value.replace("\\", "\\\\").replace("'", "\\'").replace("\"", "\\\"")
        .let { if (it.startsWith("@") || it.startsWith("?")) "\\$it" else it }

val serviceUrls = mapOf("AUTH_BASE_URL" to 4001, "LMS_BASE_URL" to 4002, "NOTIFICATION_BASE_URL" to 4003, "SYNC_BASE_URL" to 4005)
val releaseUrls = serviceUrls.keys.associateWith { setting(it).let { url -> if (url.isEmpty()) url else url.trimEnd('/') + "/" } }

val brandName = setting("BRAND_NAME").ifEmpty { "Universidad X" }
val brandColor = setting("BRAND_PRIMARY_COLOR").takeIf { it.matches(Regex("#[0-9a-fA-F]{6}")) }.orEmpty()
// Carpeta res/ propia del cliente (ícono); pisa a la de main.
val brandRes = setting("BRAND_ANDROID_RES")

android {
    namespace = "com.universidadx"
    compileSdk = 35

    defaultConfig {
        applicationId = "com.universidadx"
        minSdk = 26
        targetSdk = 35
        versionCode = 1
        versionName = "1.0.0"

        resValue("string", "app_name", resString(brandName))
        resValue("color", "brand_launcher_background", brandColor.ifEmpty { "#1E3A8A" })
        buildConfigField("String", "BRAND_PRIMARY_COLOR", "\"$brandColor\"")

        ksp {
            arg("room.schemaLocation", "$projectDir/schemas")
            arg("room.incremental", "true")
        }
    }

    buildTypes {
        debug {
            serviceUrls.forEach { (name, port) -> buildConfigField("String", name, "\"http://10.0.2.2:$port/\"") }
            manifestPlaceholders["cleartext"] = "true"
        }
        release {
            releaseUrls.forEach { (name, url) -> buildConfigField("String", name, "\"$url\"") }
            manifestPlaceholders["cleartext"] = "false"
        }
    }

    if (brandRes.isNotEmpty()) {
        require(rootProject.file(brandRes).isDirectory) { "BRAND_ANDROID_RES no es una carpeta: $brandRes" }
        listOf("debug", "release").forEach { sourceSets.getByName(it).res.srcDir(rootProject.file(brandRes)) }
    }

    buildFeatures {
        buildConfig = true
        viewBinding = true
        compose    = true
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
    kotlinOptions {
        jvmTarget = "17"
    }

    composeOptions {
        kotlinCompilerExtensionVersion = "1.5.14"
    }
}

// Las URLs HTTPS solo se exigen al compilar release (debug no las necesita).
tasks.matching { it.name == "preReleaseBuild" }.configureEach {
    doFirst {
        val invalid = releaseUrls.filterValues { !it.startsWith("https://") }.keys
        require(invalid.isEmpty()) { "Release necesita URLs https:// en: ${invalid.joinToString()}" }
    }
}

dependencies {
    // ── UI ──────────────────────────────────────────────────────────────────────
    implementation(libs.androidx.core.ktx)
    implementation(libs.androidx.appcompat)
    implementation(libs.material)
    implementation(libs.androidx.constraintlayout)

    // ── Jetpack Compose ──────────────────────────────────────────────────────────
    val composeBom = platform("androidx.compose:compose-bom:2024.09.02")
    implementation(composeBom)
    implementation("androidx.compose.ui:ui")
    implementation("androidx.compose.ui:ui-tooling-preview")
    implementation("androidx.compose.material3:material3")
    implementation("androidx.compose.material:material-icons-extended")
    implementation("androidx.activity:activity-compose:1.9.2")
    implementation("androidx.lifecycle:lifecycle-viewmodel-compose:2.8.5")
    implementation("androidx.navigation:navigation-compose:2.8.1")
    debugImplementation("androidx.compose.ui:ui-tooling")

    // ── Biometría ─────────────────────────────────────────────────────────────────
    implementation("androidx.biometric:biometric:1.2.0-alpha05")

    // ── Lifecycle + ViewModel + Coroutines ────────────────────────────────────────
    implementation(libs.androidx.lifecycle.viewmodel.ktx)
    implementation(libs.androidx.lifecycle.runtime.ktx)
    implementation(libs.kotlinx.coroutines.android)

    // ── Room (SQLite offline) ─────────────────────────────────────────────────────
    val roomVersion = "2.6.1"
    implementation("androidx.room:room-runtime:$roomVersion")
    implementation("androidx.room:room-ktx:$roomVersion")
    ksp("androidx.room:room-compiler:$roomVersion")

    // ── WorkManager (sync + descarga) ─────────────────────────────────────────────
    implementation("androidx.work:work-runtime-ktx:2.12.0")
    implementation("androidx.hilt:hilt-work:1.2.0")
    implementation("androidx.hilt:hilt-navigation-compose:1.2.0")

    // ── Hilt (DI) ────────────────────────────────────────────────────────────────
    implementation("com.google.dagger:hilt-android:2.51.1")
    ksp("com.google.dagger:hilt-android-compiler:2.51.1")
    ksp("androidx.hilt:hilt-compiler:1.2.0")

    // ── Almacenamiento seguro ─────────────────────────────────────────────────────
    implementation("androidx.security:security-crypto:1.1.0-alpha06")

    // ── Push (FCM) ───────────────────────────────────────────────────────────────
    implementation(platform("com.google.firebase:firebase-bom:33.4.0"))
    implementation("com.google.firebase:firebase-messaging")

    // ── Red ───────────────────────────────────────────────────────────────────────
    implementation("com.squareup.retrofit2:retrofit:2.11.0")
    implementation("com.squareup.retrofit2:converter-gson:2.11.0")
    implementation("com.squareup.okhttp3:logging-interceptor:4.12.0")

    // ── Media3 / ExoPlayer (HLS + local) ─────────────────────────────────────────
    val media3 = "1.4.1"
    implementation("androidx.media3:media3-exoplayer:$media3")
    implementation("androidx.media3:media3-exoplayer-hls:$media3")
    implementation("androidx.media3:media3-ui:$media3")
    implementation("androidx.media3:media3-session:$media3")

    // ── Imágenes ──────────────────────────────────────────────────────────────────
    implementation("io.coil-kt:coil-compose:2.7.0")

    // ── DataStore (preferencias) ──────────────────────────────────────────────────
    implementation("androidx.datastore:datastore-preferences:1.1.1")

    // ── Tests ─────────────────────────────────────────────────────────────────────
    testImplementation(libs.junit)
    androidTestImplementation(libs.androidx.junit)
    androidTestImplementation(libs.androidx.espresso.core)
    testImplementation("androidx.room:room-testing:$roomVersion")
}

// El test de contrato lee las fixtures del sync de lms-service: si solo cambian ellas, debe volver a correr.
tasks.withType<Test>().configureEach { inputs.dir(rootProject.file("../services/lms-service/src/__tests__/sync/contract")) }
