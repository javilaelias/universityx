import 'dotenv/config';
import { app } from './app';
import { connectPostgres } from './db/postgres';
import { connectRedis } from './db/redis';
import { env } from './config/env';
import { startNotificationWorker } from './modules/notification/queues/notification.worker';

let worker: ReturnType<typeof startNotificationWorker> | undefined;

async function start() {
  console.log(`\n🚀  lms-service  [${env.NODE_ENV}]`);

  await connectPostgres();
  await connectRedis();

  worker = startNotificationWorker();
  console.log('✓ Worker de notificaciones iniciado');

  app.listen(env.PORT, () => {
    console.log(`✓  Escuchando en http://localhost:${env.PORT}`);
    console.log(`   Health: http://localhost:${env.PORT}/health`);
    console.log(`\n   Endpoints principales:`);
    console.log(`   GET    /api/dashboard`);
    console.log(`   GET    /api/courses`);
    console.log(`   GET    /api/courses/:id`);
    console.log(`   POST   /api/enrollments`);
    console.log(`   GET    /api/enrollments`);
    console.log(`   GET    /api/courses/:id/progress`);
    console.log(`   POST   /api/progress`);
    console.log(`   GET    /api/quizzes/:contentItemId`);
    console.log(`   POST   /api/quizzes/:contentItemId/submit`);
  });
}

// worker.close() espera los envíos en curso; si Redis no responde, se sale igual a los 8 s.
function shutdown(signal: string) {
  console.log(`${signal} — cerrando lms-service...`);
  setTimeout(() => process.exit(0), 8_000).unref();
  Promise.resolve(worker?.close()).finally(() => process.exit(0));
}
process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT',  () => shutdown('SIGINT'));

start().catch((err) => { console.error('Error al iniciar lms-service:', err); process.exit(1); });
