import { Router, type Request, type Response, type NextFunction } from 'express';
import { requireAuth }   from '../middleware/auth';
import { requireInternalToken } from '../middleware/internal-token';
import * as ctrl         from '../controllers/notification.controller';

const router = Router();

// Express 4 no captura promesas rechazadas: sin esto un fallo de la BD o Redis tumbaría todo lms.
const safe = (handler: (req: Request, res: Response) => Promise<void>) =>
  (req: Request, res: Response, next: NextFunction) => { handler(req, res).catch(next); };

// Internal — service-to-service, exige X-Internal-Token (INTERNAL_SERVICE_TOKEN)
router.post('/trigger', requireInternalToken, safe(ctrl.trigger));

// User-facing — require JWT
router.get ('/',          requireAuth, safe(ctrl.list));
router.get ('/count',     requireAuth, safe(ctrl.unreadCount));
router.put ('/read-all',  requireAuth, safe(ctrl.markAllRead));
router.put ('/:id/read',  requireAuth, safe(ctrl.markRead));
router.post  ('/devices', requireAuth, safe(ctrl.registerDevice));
router.delete('/devices', requireAuth, safe(ctrl.unregisterDevice));

export default router;
