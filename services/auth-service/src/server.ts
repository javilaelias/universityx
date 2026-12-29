import 'dotenv/config';
import { app } from './app';
import { connectPostgres, query } from './db/postgres';
import { connectRedis } from './db/redis';
import { env } from './config/env';
import { PRIVACY_CONSENTS_DDL } from './lib/privacy';

async function start() {
  console.log(`\n🚀  auth-service  [${env.NODE_ENV}]`);

  await connectPostgres();
  await connectRedis();
  // Migración 013: initdb no corre sobre un volumen con datos. Sin la columna no hay login.
  await query('ALTER TABLE users ADD COLUMN IF NOT EXISTS token_version INTEGER NOT NULL DEFAULT 0');
  // Migración 015: sin la tabla de constancias no hay registro.
  for (const ddl of PRIVACY_CONSENTS_DDL) await query(ddl);

  app.listen(env.PORT, () => {
    console.log(`✓  Escuchando en http://localhost:${env.PORT}`);
    console.log(`   Health: http://localhost:${env.PORT}/health`);
    console.log(`\n   Endpoints disponibles:`);
    console.log(`   POST  /auth/register`);
    console.log(`   POST  /auth/login`);
    console.log(`   POST  /auth/refresh`);
    console.log(`   POST  /auth/logout`);
    console.log(`   GET   /auth/me              (requiere Bearer token)`);
    console.log(`   POST  /auth/logout-all      (requiere Bearer token)`);
    console.log(`   POST  /auth/sso/provision   (JIT: Google / Microsoft)`);
    console.log(`   POST  /auth/sso/exchange-code (SAML one-time code)`);
    console.log(`   GET   /auth/sso/saml/metadata`);
    console.log(`   GET   /auth/sso/init        (SAML redirect → IdP)`);
    console.log(`   POST  /auth/sso/callback    (SAML ACS)`);
  });
}

process.on('SIGTERM', gracefulShutdown);
process.on('SIGINT',  gracefulShutdown);

function gracefulShutdown(signal: string) {
  console.log(`\n${signal} recibido — cerrando auth-service...`);
  process.exit(0);
}

start().catch((err) => {
  console.error('Error al iniciar auth-service:', err);
  process.exit(1);
});
