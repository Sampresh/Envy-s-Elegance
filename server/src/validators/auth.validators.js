import { z } from 'zod';

const email = z.string().trim().toLowerCase().pipe(z.email('Enter a valid email'));
// bcrypt reads only the first 72 bytes, so longer passwords would be silently truncated
const password = z
  .string()
  .min(10, 'Use at least 10 characters')
  .refine((v) => Buffer.byteLength(v, 'utf8') <= 72, 'Use at most 72 bytes (about 72 characters)');

export const loginSchema = z.object({ email, password: z.string().min(1, 'Enter your password').max(128) });
export const forgotSchema = z.object({ email });
export const resetSchema = z.object({ token: z.string().min(32).max(256), password });
export const changePasswordSchema = z.object({ currentPassword: z.string().min(1).max(128), newPassword: password });
