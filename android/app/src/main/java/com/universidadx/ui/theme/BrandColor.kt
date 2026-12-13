package com.universidadx.ui.theme

import androidx.compose.material3.ColorScheme
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.lerp
import androidx.compose.ui.graphics.luminance

/** Aplica el color de marca (`#rrggbb`; vacío = esquema de Material sin cambios). */
fun ColorScheme.withBrand(hex: String): ColorScheme {
    if (hex.isEmpty()) return this
    val color = readableOn(Color(0xFF000000 or hex.removePrefix("#").toLong(16)), surface)
    val onColor = if (contrast(color, Color.White) >= contrast(color, Color.Black)) Color.White else Color.Black
    return copy(primary = color, onPrimary = onColor)
}

/** Acerca el color a blanco (fondo oscuro) o negro (fondo claro) hasta contraste 4.5:1. */
fun readableOn(color: Color, background: Color): Color {
    val target = if (background.luminance() < 0.5f) Color.White else Color.Black
    var result = color
    var step = 1
    while (contrast(result, background) < 4.5f && step <= 20) {
        result = lerp(color, target, step++ / 20f)
    }
    return result
}

fun contrast(a: Color, b: Color): Float {
    val la = a.luminance()
    val lb = b.luminance()
    return (maxOf(la, lb) + 0.05f) / (minOf(la, lb) + 0.05f)
}
