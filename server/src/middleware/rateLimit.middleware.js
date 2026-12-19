import { rateLimit } from 'express-rate-limit';

const make = (windowMs, limit, message) =>
  rateLimit({
    windowMs,
    limit,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    message: { success: false, message },
  });

export const apiLimiter = make(15 * 60 * 1000, 300, 'Too many requests, please slow down.');
export const authLimiter = make(15 * 60 * 1000, 20, 'Too many attempts. Try again in a few minutes.');
export const leadLimiter = make(60 * 60 * 1000, 5, 'Thanks! We already have your message. Try again later if you need to send another.');
