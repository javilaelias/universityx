// Módulo de notificaciones (antes notification-service, ADR-001). Se monta en /notifications
// antes del express.json global y del router /api: trae su parser, su 404 y sus errores {message}.
import express, { Router, type ErrorRequestHandler } from 'express';
import routes from './routes/notification.routes';

export const notificationModule = Router();

notificationModule.use(express.json());
notificationModule.use(routes);
notificationModule.use((_req, res) => { res.status(404).json({ message: 'Not found' }); });

const onError: ErrorRequestHandler = (err, req, res, _next) => {
  const status = (err as { status?: number }).status ?? 500;
  if (status >= 500) console.error(`[notifications] ${req.method} ${req.path} →`, err);
  res.status(status).json({ message: status >= 500 ? 'Error interno del servidor' : 'Payload inválido' });
};
notificationModule.use(onError);
