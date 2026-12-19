import { env, validateEnv } from './src/config/env.js';

validateEnv();

const { connectDB, prisma } = await import('./src/config/db.js');
const { default: app } = await import('./src/app.js');
const { logger } = await import('./src/utils/logger.js');

await connectDB();

const server = app.listen(env.port, () => logger.info(`API listening on :${env.port} (${env.nodeEnv})`));

const shutdown = (signal) => {
  logger.info(`${signal} received, shutting down`);
  server.close(async () => {
    await prisma.$disconnect();
    process.exit(0);
  });
  setTimeout(() => process.exit(1), 10_000).unref();
};
process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));
process.on('unhandledRejection', (err) => logger.error(err));
