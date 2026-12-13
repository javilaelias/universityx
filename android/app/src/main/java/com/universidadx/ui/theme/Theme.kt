package com.universidadx.ui.theme

import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.material3.darkColorScheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import com.universidadx.BuildConfig

/** Tema claro/oscuro según el sistema. El Surface pinta el fondo y el color de texto del esquema. */
@Composable
fun UniversidadXTheme(content: @Composable () -> Unit) {
    val base = if (isSystemInDarkTheme()) darkColorScheme() else lightColorScheme()
    MaterialTheme(colorScheme = base.withBrand(BuildConfig.BRAND_PRIMARY_COLOR)) {
        Surface(content = content)
    }
}
