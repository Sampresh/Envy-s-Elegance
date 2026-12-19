import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import { env } from './config/env.js';
import { apiLimiter } from './middleware/rateLimit.middleware.js';
import { errorHandler, notFound } from './middleware/errorHandler.middleware.js';
import routes from './routes/index.js';

const app = express();

app.use(helmet());
app.set('trust proxy', 1); // Render sits one proxy in front
app.disable('x-powered-by');

if (env.forceHttps) {
  app.use((req, res, next) => {
    if (req.secure || req.path === '/health') return next();
    res.redirect(308, `https://${req.get('host')}${req.originalUrl}`);
  });
}

app.use(cors({ origin: env.clientUrl, credentials: true }));
// (no webhook routes: this project takes no payments)
app.use(express.json({ limit: '100kb' }));
app.use(cookieParser());
app.use('/api', apiLimiter);

app.get('/health', (_req, res) => res.json({ status: 'ok', uptime: Math.round(process.uptime()) }));
app.use('/api/v1', routes);

app.use(notFound);
app.use(errorHandler);

export default app;
