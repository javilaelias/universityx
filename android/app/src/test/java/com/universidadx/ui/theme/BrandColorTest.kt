package com.universidadx.ui.theme

import androidx.compose.material3.darkColorScheme
import androidx.compose.material3.lightColorScheme
import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Test

class BrandColorTest {
    @Test
    fun emptyKeepsScheme() {
        val scheme = lightColorScheme()
        assertEquals(scheme.primary, scheme.withBrand("").primary)
    }

    @Test
    fun brandIsReadableInBothThemes() {
        for (hex in listOf("#000000", "#ffffff", "#16a34a", "#1e3a8a", "#facc15")) {
            for (scheme in listOf(lightColorScheme(), darkColorScheme())) {
                val branded = scheme.withBrand(hex)
                assertTrue(hex, contrast(branded.primary, branded.surface) >= 4.5f)
                assertTrue(hex, contrast(branded.primary, branded.onPrimary) >= 4.5f)
            }
        }
    }
}
