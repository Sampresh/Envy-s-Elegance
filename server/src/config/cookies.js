import { env } from './env.js';

export const REFRESH_COOKIE = 'ee_rt';

/** Refresh cookie: httpOnly, secure in production, scoped to the auth routes. */
export const refreshCookieOptions = (maxAgeMs) => ({
  httpOnly: true,
  secure: env.isProd,
  // client and api live on sibling subdomains of the same site, so Lax works
  sameSite: 'lax',
  path: '/api/v1/auth',
  maxAge: maxAgeMs,
});
