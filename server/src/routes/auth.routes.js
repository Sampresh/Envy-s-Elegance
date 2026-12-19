import { Router } from 'express';
import { asyncHandler as h } from '../utils/asyncHandler.js';
import { validate } from '../validators/validate.js';
import { changePasswordSchema, forgotSchema, loginSchema, resetSchema } from '../validators/auth.validators.js';
import { verifyToken } from '../middleware/auth.middleware.js';
import { authLimiter } from '../middleware/rateLimit.middleware.js';
import * as auth from '../controllers/auth.controller.js';

const router = Router();

router.post('/login', authLimiter, validate(loginSchema), h(auth.login));
router.post('/refresh', h(auth.refresh));
router.post('/logout', h(auth.logout));
router.get('/me', verifyToken, h(auth.me));
router.post('/forgot-password', authLimiter, validate(forgotSchema), h(auth.forgotPassword));
router.post('/reset-password', authLimiter, validate(resetSchema), h(auth.resetPassword));
router.post('/change-password', verifyToken, authLimiter, validate(changePasswordSchema), h(auth.changePassword));

export default router;
