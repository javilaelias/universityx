import 'dotenv/config';
import { z } from 'zod';

const schema = z.object({
  PORT:         z.string().default('4007'),
  DATABASE_URL: z.string(),
  JWT_SECRET:   z.string(),
  ISSUER_URL:   z.string().default('https://universidadx.com'),
  // Vacío = BRAND_NAME (marca configurable) o 'Universidad X'.
  ISSUER_NAME:  z.preprocess(
    v => (typeof v === 'string' && v.trim() ? v.trim() : process.env.BRAND_NAME?.trim() || 'Universidad X'),
    z.string(),
  ),
  // Aviso "certificado emitido" a lms (/notifications/trigger). Sin token no se avisa.
  NOTIFICATION_SERVICE_URL: z.string().url().default('http://localhost:4002'),
  INTERNAL_SERVICE_TOKEN:   z.string().default(''),
  // URL pública de la web, para el enlace al certificado del correo.
  WEB_BASE_URL:             z.string().url().default('http://localhost:3000'),
  NODE_ENV:     z.enum(['development', 'production', 'test']).default('development'),
});

export const env = schema.parse(process.env);
