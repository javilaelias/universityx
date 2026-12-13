package com.universidadx.worker

import android.content.Context
import android.util.Log
import androidx.hilt.work.HiltWorker
import androidx.work.*
import com.universidadx.auth.TokenManager
import com.universidadx.data.local.db.dao.SyncQueueDao
import com.universidadx.data.remote.api.SyncApi
import com.universidadx.data.remote.api.SyncBatchBody
import com.universidadx.data.remote.api.acceptedKeys
import com.universidadx.data.remote.api.toDto
import dagger.assisted.Assisted
import dagger.assisted.AssistedInject
import java.util.UUID
import java.util.concurrent.TimeUnit

@HiltWorker
class SyncWorker @AssistedInject constructor(
    @Assisted ctx: Context,
    @Assisted params: WorkerParameters,
    private val syncQueueDao: SyncQueueDao,
    private val syncApi:      SyncApi,
    private val tokenManager: TokenManager,
) : CoroutineWorker(ctx, params) {

    override suspend fun doWork(): Result {
        // El servidor atribuye el lote al usuario del token: solo se envía lo suyo.
        val userId = tokenManager.userId ?: return Result.success()
        val pending = syncQueueDao.getPending(userId)
        if (pending.isEmpty()) return Result.success()

        // Las filas que no cumplen el contrato no se envían y quedan pendientes.
        val sent = pending.mapNotNull { entity -> entity.toDto()?.let { entity.id to it } }
        syncQueueDao.incrementRetry(pending.map { it.id } - sent.map { it.first }.toSet())
        if (sent.isEmpty()) return Result.success()

        Log.d(TAG, "Syncing ${sent.size} events")

        return try {
            val result = syncApi.syncBatch(SyncBatchBody(deviceId(), sent.map { it.second }))
            Log.d(TAG, "Sync done — applied=${result.applied} skipped=${result.skipped} errors=${result.errors}")

            val accepted = result.acceptedKeys()
            val (done, failed) = sent.partition { it.second.idempotencyKey in accepted }
            syncQueueDao.markSynced(done.map { it.first })
            syncQueueDao.incrementRetry(failed.map { it.first })

            // Prune old synced events older than 7 days
            syncQueueDao.pruneSynced(System.currentTimeMillis() - 7 * 24 * 3600 * 1000L)

            if (failed.isNotEmpty() && runAttemptCount < 3) Result.retry() else Result.success()
        } catch (e: Exception) {
            Log.w(TAG, "Sync failed: ${e.message}")
            syncQueueDao.incrementRetry(sent.map { it.first })
            if (runAttemptCount < 3) Result.retry() else Result.failure()
        }
    }

    // Identificador de instalación, sin datos del equipo.
    private fun deviceId(): String {
        val prefs = applicationContext.getSharedPreferences("ux_sync", Context.MODE_PRIVATE)
        return prefs.getString("device_id", null)
            ?: UUID.randomUUID().toString().also { prefs.edit().putString("device_id", it).apply() }
    }

    companion object {
        private const val TAG        = "SyncWorker"
        const val WORK_NAME_PERIODIC = "sync_periodic"
        const val WORK_NAME_IMMEDIATE = "sync_immediate"

        fun periodicRequest(): PeriodicWorkRequest =
            PeriodicWorkRequestBuilder<SyncWorker>(15, TimeUnit.MINUTES)
                .setConstraints(
                    Constraints.Builder()
                        .setRequiredNetworkType(NetworkType.CONNECTED)
                        .build()
                )
                .setBackoffCriteria(BackoffPolicy.EXPONENTIAL, 30, TimeUnit.SECONDS)
                .build()

        fun immediateRequest(): OneTimeWorkRequest =
            OneTimeWorkRequestBuilder<SyncWorker>()
                .setConstraints(
                    Constraints.Builder()
                        .setRequiredNetworkType(NetworkType.CONNECTED)
                        .build()
                )
                .build()
    }
}
