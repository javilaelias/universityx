// Módulo de sync offline (antes sync-service, ADR-001). Se monta en /sync antes del express.json
// global (200 KB) y del router /api: trae su parser de 1 MB, su 404 y sus errores {message}.
import express, { Router, type ErrorRequestHandler } from 'express';
import routes from './routes/sync.routes';

export const syncModule = Router();

syncModule.use(express.json({ limit: '1mb' }));
syncModule.use(routes);
syncModule.use((_req, res) => { res.status(404).json({ message: 'Not found' }); });

const onError: ErrorRequestHandler = (err, req, res, _next) => {
  const status = (err as { status?: number }).status ?? 500;
  if (status >= 500) console.error(`[sync] ${req.method} ${req.path} →`, err);
  res.status(status).json({ message: status >= 500 ? 'Error interno' : 'Solicitud inválida' });
};
syncModule.use(onError);
