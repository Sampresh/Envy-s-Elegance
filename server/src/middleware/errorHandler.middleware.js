import { Prisma } from '@prisma/client';
import { env } from '../config/env.js';
import { ApiError } from '../utils/ApiError.js';
import { logger } from '../utils/logger.js';

export function notFound(req, _res, next) {
  next(ApiError.notFound(`Route not found: ${req.method} ${req.originalUrl}`));
}

// eslint-disable-next-line no-unused-vars
export function errorHandler(err, req, res, _next) {
  let status = err.statusCode || 500;
  let message = err.message || 'Something went wrong';
  let details = err.details;

  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    if (err.code === 'P2025') [status, message] = [404, 'Not found'];
    else if (err.code === 'P2002') [status, message] = [409, 'Already exists'];
  } else if (err.type === 'entity.parse.failed') {
    [status, message] = [400, 'Malformed JSON'];
  } else if (err.type === 'entity.too.large') {
    [status, message] = [413, 'Payload too large'];
  }

  if (status >= 500) {
    logger.error(err);
    if (env.isProd) [message, details] = ['Something went wrong', undefined];
  }

  res.status(status).json({
    success: false,
    message,
    ...(details && { details }),
    ...(!env.isProd && status >= 500 && !(err instanceof ApiError) && { stack: err.stack }),
  });
}
