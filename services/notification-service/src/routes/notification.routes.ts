import { Router }         from 'express';
import { requireAuth }   from '../middleware/auth';
import { requireInternalToken } from '../middleware/internal-token';
import * as ctrl         from '../controllers/notification.controller';

const router = Router();

// Internal — service-to-service, exige X-Internal-Token (INTERNAL_SERVICE_TOKEN)
router.post('/trigger', requireInternalToken, ctrl.trigger);

// User-facing — require JWT
router.get ('/',          requireAuth, ctrl.list);
router.get ('/count',     requireAuth, ctrl.unreadCount);
router.put ('/read-all',  requireAuth, ctrl.markAllRead);
router.put ('/:id/read',  requireAuth, ctrl.markRead);
router.post  ('/devices', requireAuth, ctrl.registerDevice);
router.delete('/devices', requireAuth, ctrl.unregisterDevice);

export default router;
