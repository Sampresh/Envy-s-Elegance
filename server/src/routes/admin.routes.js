import { Router } from 'express';
import { asyncHandler as h } from '../utils/asyncHandler.js';
import { validate } from '../validators/validate.js';
import { idParamSchema, listLeadsSchema, updateLeadSchema } from '../validators/lead.validators.js';
import { verifyToken } from '../middleware/auth.middleware.js';
import { requireAdmin } from '../middleware/admin.middleware.js';
import * as admin from '../controllers/admin.controller.js';

const router = Router();

router.use(verifyToken, requireAdmin);

router.get('/stats', h(admin.stats));
router.get('/leads', validate(listLeadsSchema, 'query'), h(admin.listLeads));
router.get('/leads/:id', validate(idParamSchema, 'params'), h(admin.getLead));
router.patch('/leads/:id', validate(idParamSchema, 'params'), validate(updateLeadSchema), h(admin.updateLead));
router.delete('/leads/:id', validate(idParamSchema, 'params'), h(admin.deleteLead));

export default router;
