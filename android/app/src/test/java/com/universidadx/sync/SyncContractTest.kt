package com.universidadx.sync

import com.google.gson.Gson
import com.google.gson.JsonParser
import com.universidadx.data.local.entity.SyncQueueEntity
import com.universidadx.data.remote.api.SyncBatchBody
import com.universidadx.data.remote.api.SyncResultDto
import com.universidadx.data.remote.api.acceptedKeys
import com.universidadx.data.remote.api.toDto
import org.junit.Assert.assertEquals
import org.junit.Assert.assertNull
import org.junit.Test
import java.io.File
import java.time.Instant

// Mismas fixtures que valida lms-service (src/__tests__/sync/contract.test.ts).
class SyncContractTest {

    private fun fixture(name: String) =
        File("../../services/lms-service/src/__tests__/sync/contract/$name").readText()

    private fun row(type: String, key: String, content: String, at: String, payload: String) = SyncQueueEntity(
        idempotencyKey = key,
        eventType      = type,
        userId         = "u1",
        contentItemId  = content,
        payloadJson    = payload,
        createdAt      = Instant.parse(at).toEpochMilli(),
    )

    private val item = "00000000-0000-0000-0000-000000000020"

    @Test
    fun `las filas de la cola producen la peticion grabada`() {
        val rows = listOf(
            row("progress_update", "00000000-0000-4000-8000-000000000001", item,
                "2026-12-06T10:00:00Z", """{"progress_seconds":30,"completed":false}"""),
            row("content_complete", "00000000-0000-4000-8000-000000000002", item,
                "2026-12-06T10:00:01Z", "{}"),
            row("quiz_submit", "00000000-0000-4000-8000-000000000003", "00000000-0000-0000-0000-000000000021",
                "2026-12-06T10:00:02Z", """{"score":80.0,"answers":{}}"""),
        )
        val body = SyncBatchBody("device-contract-1", rows.map { it.toDto()!! })

        assertEquals(
            JsonParser.parseString(fixture("batch-request.json")),
            JsonParser.parseString(Gson().toJson(body)),
        )
    }

    @Test
    fun `solo applied y skipped cuentan como sincronizados`() {
        val result = Gson().fromJson(fixture("batch-response.json"), SyncResultDto::class.java)

        assertEquals(1, result.errors)
        assertEquals(
            setOf("00000000-0000-4000-8000-000000000001", "00000000-0000-4000-8000-000000000002"),
            result.acceptedKeys(),
        )
    }

    @Test
    fun `una clave antigua se convierte en un UUID estable`() {
        val legacy = row("content_complete", "complete_u1_$item", item, "2026-12-06T10:00:00Z", "{}")
        val key = legacy.toDto()!!.idempotencyKey

        assertEquals(36, key.length)
        assertEquals(key, legacy.toDto()!!.idempotencyKey)
    }

    @Test
    fun `una fila que no cumple el contrato no se envia`() {
        assertNull(row("content_complete", "k", "no-uuid", "2026-12-06T10:00:00Z", "{}").toDto())
        assertNull(row("otro", "k", item, "2026-12-06T10:00:00Z", "{}").toDto())
    }
}
