import bcrypt from 'bcryptjs';
import { prisma } from '../config/db.js';
import { REFRESH_COOKIE, refreshCookieOptions } from '../config/cookies.js';
import { ApiError } from '../utils/ApiError.js';
import { ok } from '../utils/ApiResponse.js';
import { logger } from '../utils/logger.js';
import { randomToken, sha256 } from '../lib/crypto.js';
import { issueTokenPair, refreshTtlMs, revokeAllForUser, revokeRefreshToken, rotateRefreshToken } from '../services/token.service.js';
import { sendPasswordReset } from '../services/email.service.js';

const BCRYPT_COST = 12;
const FREE_ATTEMPTS = 5;
const BASE_LOCK_MS = 15 * 60 * 1000;
const MAX_LOCK_MS = 24 * 60 * 60 * 1000;
// compared against when the email is unknown, so both paths cost one bcrypt
const DUMMY_HASH = bcrypt.hashSync('not-a-real-password', BCRYPT_COST);

const publicUser = (u) => ({ id: u.id, email: u.email, name: u.name, role: u.role });
const meta = (req) => ({ ip: req.ip, userAgent: req.get('user-agent') });

const setRefreshCookie = (res, token) => res.cookie(REFRESH_COOKIE, token, refreshCookieOptions(refreshTtlMs()));
const clearRefreshCookie = (res) => res.clearCookie(REFRESH_COOKIE, { ...refreshCookieOptions(0), maxAge: undefined });

export async function login(req, res) {
  const { email, password } = req.valid.body;
  const user = await prisma.user.findUnique({ where: { email } });

  if (user?.lockedUntil && user.lockedUntil > new Date()) {
    throw ApiError.tooMany('Too many failed attempts. Try again later.');
  }

  const valid = await bcrypt.compare(password, user?.passwordHash ?? DUMMY_HASH);
  if (!user || !valid || !user.isActive) {
    if (user) {
      // progressive lockout: 15m after 5 misses, doubling per further miss, capped at 24h
      const attempts = user.failedLoginAttempts + 1;
      const over = attempts - FREE_ATTEMPTS;
      const lockedUntil = over >= 0 ? new Date(Date.now() + Math.min(BASE_LOCK_MS * 2 ** over, MAX_LOCK_MS)) : null;
      await prisma.user.update({ where: { id: user.id }, data: { failedLoginAttempts: attempts, lockedUntil } });
      if (lockedUntil) logger.warn(`Login locked for ${user.email} until ${lockedUntil.toISOString()}`);
    }
    throw ApiError.unauthorized('Invalid email or password');
  }

  await prisma.user.update({
    where: { id: user.id },
    data: { failedLoginAttempts: 0, lockedUntil: null, lastLoginAt: new Date() },
  });
  const { accessToken, refreshToken } = await issueTokenPair(user, meta(req));
  setRefreshCookie(res, refreshToken);
  ok(res, { user: publicUser(user), accessToken }, 'Signed in');
}

export async function refresh(req, res) {
  const token = req.cookies?.[REFRESH_COOKIE];
  if (!token) throw ApiError.unauthorized('Session expired');
  try {
    const { user, accessToken, refreshToken } = await rotateRefreshToken(token, meta(req));
    setRefreshCookie(res, refreshToken);
    ok(res, { user: publicUser(user), accessToken });
  } catch (err) {
    clearRefreshCookie(res);
    throw err;
  }
}

export async function logout(req, res) {
  await revokeRefreshToken(req.cookies?.[REFRESH_COOKIE]);
  clearRefreshCookie(res);
  ok(res, null, 'Signed out');
}

export async function me(req, res) {
  ok(res, { user: publicUser(req.user) });
}

const GENERIC_RESET = 'If that email belongs to an account, a reset link is on its way.';

export async function forgotPassword(req, res) {
  const { email } = req.valid.body;
  const user = await prisma.user.findUnique({ where: { email } });
  if (user?.isActive) {
    const token = randomToken(32);
    await prisma.passwordResetToken.create({
      data: { userId: user.id, tokenHash: sha256(token), expiresAt: new Date(Date.now() + 60 * 60 * 1000) },
    });
    sendPasswordReset(user, token).catch((err) => logger.error(`Reset email failed: ${err.message}`));
  }
  ok(res, null, GENERIC_RESET);
}

export async function resetPassword(req, res) {
  const { token, password } = req.valid.body;
  const row = await prisma.passwordResetToken.findUnique({ where: { tokenHash: sha256(token) } });
  if (!row || row.usedAt || row.expiresAt < new Date()) throw ApiError.badRequest('This reset link is invalid or has expired');

  const passwordHash = await bcrypt.hash(password, BCRYPT_COST);
  await prisma.$transaction([
    prisma.passwordResetToken.updateMany({ where: { userId: row.userId, usedAt: null }, data: { usedAt: new Date() } }),
    prisma.user.update({ where: { id: row.userId }, data: { passwordHash, failedLoginAttempts: 0, lockedUntil: null } }),
  ]);
  await revokeAllForUser(row.userId);
  ok(res, null, 'Password updated. You can sign in now.');
}

export async function changePassword(req, res) {
  const { currentPassword, newPassword } = req.valid.body;
  const user = await prisma.user.findUnique({ where: { id: req.user.id } });
  if (!(await bcrypt.compare(currentPassword, user.passwordHash))) throw ApiError.badRequest('Current password is wrong');
  const passwordHash = await bcrypt.hash(newPassword, BCRYPT_COST);
  await prisma.user.update({ where: { id: user.id }, data: { passwordHash } });
  await revokeAllForUser(user.id);
  clearRefreshCookie(res);
  ok(res, null, 'Password changed. Please sign in again.');
}
