import 'dotenv/config';
import { z } from 'zod';

const schema = z.object({
  PORT:                   z.string().default('4004'),
  DATABASE_URL:           z.string(),
  JWT_SECRET:             z.string(),
  NODE_ENV:               z.enum(['development', 'production', 'test']).default('development'),
  NOTIFICATION_SERVICE_URL: z.string().default('http://localhost:4003'),
  // Token compartido con notification-service (cabecera X-Internal-Token en /notifications/trigger)
  INTERNAL_SERVICE_TOKEN:   z.string().default(''),
}).refine((e) => e.NODE_ENV !== 'production' || e.INTERNAL_SERVICE_TOKEN.length > 0, {
  message: 'INTERNAL_SERVICE_TOKEN es obligatoria en production',
  path:    ['INTERNAL_SERVICE_TOKEN'],
});

export const env = schema.parse(process.env);
