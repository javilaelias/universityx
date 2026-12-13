import { Router }      from 'express';
import { requireAuth } from '../../notification/middleware/auth';
import * as ctrl       from '../controllers/sync.controller';

const router = Router();

router.use(requireAuth);
router.post('/batch',  ctrl.batch);
router.get ('/status', (req, res, next) => {
  ctrl.status(req, res).catch(next);   // Express 4 no captura promesas rechazadas
});

export default router;
