import dotenv from 'dotenv';

dotenv.config({ quiet: true });

const isProd = process.env.NODE_ENV === 'production';

/** Required everywhere. The server refuses to start without them. */
const REQUIRED = ['DATABASE_URL', 'CLIENT_URL', 'JWT_ACCESS_SECRET', 'JWT_REFRESH_SECRET'];
/** Required in production only. In development, email is logged instead of sent. */
const REQUIRED_IN_PROD = ['DIRECT_URL', 'SERVER_PUBLIC_URL', 'SMTP_HOST', 'SMTP_USER', 'SMTP_PASS', 'FROM_EMAIL', 'LEAD_NOTIFY_EMAIL'];

const stripSlash = (v) => (v ? v.replace(/\/+$/, '') : v);

export function validateEnv() {
  const missing = [...REQUIRED, ...(isProd ? REQUIRED_IN_PROD : [])].filter((k) => !process.env[k]);
  if (missing.length) {
    console.error(`[env] Missing required variables: ${missing.join(', ')}`);
    process.exit(1);
  }
  for (const k of ['JWT_ACCESS_SECRET', 'JWT_REFRESH_SECRET']) {
    if (process.env[k].length < 32) console.warn(`[env] ${k} is shorter than 32 characters`);
  }
  if (isProd) {
    const placeholder = /replace-with|dev-only|change-me|changeme|secret123/i;
    for (const k of ['JWT_ACCESS_SECRET', 'JWT_REFRESH_SECRET']) {
      if (placeholder.test(process.env[k]) || process.env[k].length < 32) {
        console.error(`[env] ${k} looks like a placeholder or is too short; set a random value of 64+ characters`);
        process.exit(1);
      }
    }
  }
  if (isProd && process.env.JWT_ACCESS_SECRET === process.env.JWT_REFRESH_SECRET) {
    console.error('[env] JWT_ACCESS_SECRET and JWT_REFRESH_SECRET must differ in production');
    process.exit(1);
  }
  for (const k of ['CLIENT_URL', 'SERVER_PUBLIC_URL']) {
    if (process.env[k] && process.env[k].endsWith('/')) console.warn(`[env] ${k} should not end with a slash`);
  }
}

export const env = {
  isProd,
  nodeEnv: process.env.NODE_ENV || 'development',
  port: Number(process.env.PORT) || 5001,
  clientUrl: stripSlash(process.env.CLIENT_URL),
  serverPublicUrl: stripSlash(process.env.SERVER_PUBLIC_URL),
  forceHttps: process.env.FORCE_HTTPS === 'true',
  jwt: {
    accessSecret: process.env.JWT_ACCESS_SECRET,
    refreshSecret: process.env.JWT_REFRESH_SECRET,
    accessExpiry: process.env.JWT_ACCESS_EXPIRY || '15m',
    refreshExpiry: process.env.JWT_REFRESH_EXPIRY || '7d',
  },
  smtp: {
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT) || 587,
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
  fromEmail: process.env.FROM_EMAIL,
  fromName: process.env.FROM_NAME || "Envy's Elegance",
  leadNotifyEmail: process.env.LEAD_NOTIFY_EMAIL,
};
