import crypto from 'node:crypto';
import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { prisma } from '../config/db.js';
import { ApiError } from '../utils/ApiError.js';
import { sha256 } from '../lib/crypto.js';
import { durationMs } from '../lib/duration.js';

const ALG = 'HS256';

export const signAccessToken = (user) =>
  jwt.sign({ sub: user.id, role: user.role }, env.jwt.accessSecret, { algorithm: ALG, expiresIn: env.jwt.accessExpiry });

export const verifyAccessToken = (token) => jwt.verify(token, env.jwt.accessSecret, { algorithms: [ALG] });

export const refreshTtlMs = () => durationMs(env.jwt.refreshExpiry);

/** Issues a refresh token and stores only its hash. `db` may be a transaction client. */
export async function issueRefreshToken(user, meta = {}, db = prisma) {
  const jti = crypto.randomUUID();
  const token = jwt.sign({ sub: user.id, jti }, env.jwt.refreshSecret, { algorithm: ALG, expiresIn: env.jwt.refreshExpiry });
  await db.refreshToken.create({
    data: {
      id: jti,
      userId: user.id,
      tokenHash: sha256(token),
      expiresAt: new Date(Date.now() + refreshTtlMs()),
      userAgent: meta.userAgent?.slice(0, 255),
      ip: meta.ip,
    },
  });
  return { token, jti };
}

export async function issueTokenPair(user, meta) {
  const { token: refreshToken } = await issueRefreshToken(user, meta);
  return { accessToken: signAccessToken(user), refreshToken };
}

/**
 * Rotates a refresh token. A token that was already rotated or revoked is
 * treated as stolen: every refresh token for that user is revoked.
 */
export async function rotateRefreshToken(token, meta) {
  let payload;
  try {
    payload = jwt.verify(token, env.jwt.refreshSecret, { algorithms: [ALG] });
  } catch {
    throw ApiError.unauthorized('Session expired');
  }

  const row = await prisma.refreshToken.findUnique({ where: { id: payload.jti }, include: { user: true } });
  if (!row || row.tokenHash !== sha256(token) || row.userId !== payload.sub) throw ApiError.unauthorized('Session expired');

  if (row.revokedAt) {
    await revokeAllForUser(row.userId);
    throw ApiError.unauthorized('Session expired');
  }
  if (row.expiresAt < new Date() || !row.user.isActive) throw ApiError.unauthorized('Session expired');

  const next = await prisma.$transaction(async (tx) => {
    // conditional update guards against two refreshes racing with the same token
    const { count } = await tx.refreshToken.updateMany({
      where: { id: row.id, revokedAt: null },
      data: { revokedAt: new Date() },
    });
    if (count !== 1) throw ApiError.unauthorized('Session expired');
    const issued = await issueRefreshToken(row.user, meta, tx);
    await tx.refreshToken.update({ where: { id: row.id }, data: { replacedBy: issued.jti } });
    return issued;
  });

  return { user: row.user, accessToken: signAccessToken(row.user), refreshToken: next.token };
}

export async function revokeRefreshToken(token) {
  if (!token) return;
  await prisma.refreshToken.updateMany({
    where: { tokenHash: sha256(token), revokedAt: null },
    data: { revokedAt: new Date() },
  });
}

export const revokeAllForUser = (userId) =>
  prisma.refreshToken.updateMany({ where: { userId, revokedAt: null }, data: { revokedAt: new Date() } });
