package com.universidadx.data.remote.api

import com.google.gson.JsonParser
import com.universidadx.data.local.entity.SyncQueueEntity
import java.time.Instant
import java.util.UUID

private val UUID_REGEX = Regex("[0-9a-fA-F]{8}-([0-9a-fA-F]{4}-){3}[0-9a-fA-F]{12}")

// El servidor exige UUID. Las claves locales ("progress_…", también las ya encoladas por APKs
// anteriores) se convierten de forma estable: reenviar la misma fila da la misma clave.
private fun wireKey(key: String): String =
    if (UUID_REGEX.matches(key)) key else UUID.nameUUIDFromBytes(key.toByteArray()).toString()

/** null = la fila no cumple el contrato; enviarla haría rechazar (400) el lote entero. */
fun SyncQueueEntity.toDto(): SyncEventDto? = runCatching {
    require(UUID_REGEX.matches(contentItemId))
    val base = SyncEventDto(
        type           = eventType,
        idempotencyKey = wireKey(idempotencyKey),
        contentItemId  = contentItemId,
        occurredAt     = Instant.ofEpochMilli(createdAt).toString(),
    )
    val payload = JsonParser.parseString(payloadJson).asJsonObject
    when (eventType) {
        "progress_update"  -> base.copy(
            isCompleted     = payload.get("completed").asBoolean,
            progressSeconds = payload.get("progress_seconds").asInt.coerceAtLeast(0),
        )
        "content_complete" -> base
        "quiz_submit"      -> base.copy(score = payload.get("score").asFloat.coerceIn(0f, 100f))
        else               -> null
    }
}.getOrNull()

/** Claves que el servidor ya tiene (applied o skipped). */
fun SyncResultDto.acceptedKeys(): Set<String> =
    results.filter { it.status == "applied" || it.status == "skipped" }.map { it.idempotencyKey }.toSet()
