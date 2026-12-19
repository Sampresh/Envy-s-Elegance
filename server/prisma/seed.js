import 'dotenv/config';
import bcrypt from 'bcryptjs';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();
const isProd = process.env.NODE_ENV === 'production';
const KNOWN_WEAK = ['changeme', 'password', 'admin123', 'ChangeMe123!', 'change-me-in-dev'];

async function main() {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  if (!email || !password) throw new Error('Set ADMIN_EMAIL and ADMIN_PASSWORD to seed the admin');
  if (isProd && (password.length < 12 || KNOWN_WEAK.includes(password))) {
    throw new Error('Refusing to seed a weak or placeholder ADMIN_PASSWORD in production');
  }

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    console.log(`Admin ${email} already exists; leaving the password unchanged.`);
    return;
  }
  await prisma.user.create({
    data: { email, name: process.env.ADMIN_NAME || 'Admin', role: 'ADMIN', passwordHash: await bcrypt.hash(password, 12) },
  });
  console.log(`Seeded admin ${email}`);
}

main()
  .catch((err) => {
    console.error(err.message);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
