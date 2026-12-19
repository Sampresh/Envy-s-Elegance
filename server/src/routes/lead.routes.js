import { Router } from 'express';
import { asyncHandler as h } from '../utils/asyncHandler.js';
import { validate } from '../validators/validate.js';
import { createLeadSchema } from '../validators/lead.validators.js';
import { leadLimiter } from '../middleware/rateLimit.middleware.js';
import { createLead } from '../controllers/lead.controller.js';

const router = Router();

router.post('/', leadLimiter, validate(createLeadSchema), h(createLead));

export default router;
