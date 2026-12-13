import { z } from 'zod';

const schema = z.object({
  NODE_ENV:       z.enum(['development', 'test', 'production']).default('development'),
  PORT:           z.coerce.number().default(4002),
  DATABASE_URL:   z.string().min(1),
  REDIS_URL:      z.string().min(1),
  JWT_SECRET:     z.string().min(32),
  ALLOWED_ORIGINS:z.string().default('http://localhost:3000'),
  CDN_BASE_URL:   z.string().default('http://localhost:9000'),
  CACHE_TTL_SEC:  z.coerce.number().default(300),
  // Módulo notification — SMTP_HOST vacío o "console": los correos van al log
  SMTP_HOST:      z.string().default('console'),
  SMTP_PORT:      z.string().default('587'),
  SMTP_USER:      z.string().default(''),
  SMTP_PASS:      z.string().default(''),
  // Vacío = BRAND_NAME <no-reply@universidadx.com> (ver mailFrom en modules/notification/brand.ts)
  SMTP_FROM:      z.string().default(''),
  // URL pública de la web: el enlace de reset de contraseña solo puede apuntar ahí
  WEB_BASE_URL:   z.string().url().default('http://localhost:3000'),
  // Push FCM — ruta al JSON de la cuenta de servicio de Firebase. Vacío = sin push (solo in-app + email)
  FCM_CREDENTIALS_FILE: z.string().default(''),
  // Token compartido con auth y helpdesk para POST /notifications/trigger. Vacío = /trigger rechaza todo.
  INTERNAL_SERVICE_TOKEN: z.string().default(''),
}).refine((e) => e.NODE_ENV !== 'production' || e.INTERNAL_SERVICE_TOKEN.length > 0, {
  message: 'INTERNAL_SERVICE_TOKEN es obligatoria en production',
  path:    ['INTERNAL_SERVICE_TOKEN'],
});

function loadEnv() {
  const result = schema.safeParse(process.env);
  if (!result.success) {
    console.error('❌  Variables de entorno inválidas:', result.error.flatten().fieldErrors);
    process.exit(1);
  }
  return result.data;
}

export const env = loadEnv();
