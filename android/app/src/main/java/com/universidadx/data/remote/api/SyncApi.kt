package com.universidadx.data.remote.api

import retrofit2.http.Body
import retrofit2.http.POST

// Contrato de POST /sync/batch: manda services/lms-service (modules/sync); fixtures en su src/__tests__/sync/contract/.
// Los campos null no se serializan (Gson), así cada tipo de evento envía solo los suyos.
data class SyncEventDto(
    val type:            String,
    val idempotencyKey:  String,
    val contentItemId:   String,
    val occurredAt:      String,
    val isCompleted:     Boolean? = null,
    val progressSeconds: Int?     = null,
    val score:           Float?   = null,
)

data class SyncBatchBody(val deviceId: String, val events: List<SyncEventDto>)

data class SyncEventResultDto(
    val idempotencyKey: String,
    val status:         String,   // applied | skipped | error
    val error:          String? = null,
)

data class SyncResultDto(
    val applied: Int,
    val skipped: Int,
    val errors:  Int,
    val results: List<SyncEventResultDto>,
)

interface SyncApi {
    @POST("sync/batch")
    suspend fun syncBatch(@Body body: SyncBatchBody): SyncResultDto
}
