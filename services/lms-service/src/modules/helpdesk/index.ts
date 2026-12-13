// Módulo de tickets de soporte (antes helpdesk-service, ADR-001). Se monta en /api/tickets
// antes del express.json global y del router /api: trae su parser, su 404 y sus errores {message}.
import express, { Router, type ErrorRequestHandler } from 'express';
import routes from './routes/ticket.routes';

export const helpdeskModule = Router();

helpdeskModule.use(express.json());
helpdeskModule.use(routes);
helpdeskModule.use((_req, res) => { res.status(404).json({ message: 'Not found' }); });

const onError: ErrorRequestHandler = (err, req, res, _next) => {
  const status = (err as { status?: number }).status ?? 500;
  if (status >= 500) console.error(`[tickets] ${req.method} ${req.path} →`, err);
  res.status(status).json({ message: status >= 500 ? 'Error interno' : 'Solicitud inválida' });
};
helpdeskModule.use(onError);
