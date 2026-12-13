import { Queue }        from 'bullmq';
import { redisConnection } from '../redis';

export interface NotificationJob {
  event:  string;
  userId: string;
  email:  string;
  data:   Record<string, unknown>;
  locale?: 'es' | 'en';
  inAppStored?: boolean;   // lo marca el worker tras guardar la notificación in-app
  pushSent?:    boolean;   // lo marca el worker tras intentar el push (no se repite en reintentos)
}

let queue: Queue<NotificationJob> | undefined;

function createQueue() {
  return new Queue<NotificationJob>('notifications', {
    connection: redisConnection,
    defaultJobOptions: {
      attempts:             3,
      backoff:              { type: 'exponential', delay: 3000 },
      removeOnComplete:     { count: 200 },
      removeOnFail:         { count: 50  },
    },
  });
}

// La conexión a Redis se abre en el primer encolado, no al importar la app (tests de lms).
export const notificationQueue = {
  add: (...args: Parameters<Queue<NotificationJob>['add']>) => (queue ??= createQueue()).add(...args),
};
