import type { NextFunction, Request, Response } from 'express';
import { env } from '../config/env';
import { ApiError } from '../utils/ApiError';
import { logger } from '../utils/logger';

/**
 * Single place where every error in the request lifecycle is normalized into
 * the API's error envelope. Must be registered last, after all routes.
 */
export function errorHandler(
  err: unknown,
  req: Request,
  res: Response,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  _next: NextFunction,
): void {
  if (err instanceof ApiError) {
    if (!err.isOperational) {
      logger.error(err.message, { stack: err.stack, path: req.originalUrl });
    }

    res.status(err.statusCode).json({
      success: false,
      message: err.message,
      ...(err.errors !== undefined ? { errors: err.errors } : {}),
    });
    return;
  }

  const error = err instanceof Error ? err : new Error('Unknown error');
  logger.error(error.message, { stack: error.stack, path: req.originalUrl });

  res.status(500).json({
    success: false,
    message: env.isProduction ? 'Internal server error' : error.message,
  });
}
