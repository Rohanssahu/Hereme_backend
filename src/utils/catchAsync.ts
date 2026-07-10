import type { NextFunction, Request, RequestHandler, Response } from 'express';

type AsyncRequestHandler = (req: Request, res: Response, next: NextFunction) => Promise<unknown>;

/**
 * Wraps an async controller so a rejected promise is forwarded to `next(err)`
 * instead of crashing the process. Explicit wrapper kept even though Express 5
 * auto-forwards rejections, so error propagation doesn't depend on Express version.
 */
export function catchAsync(handler: AsyncRequestHandler): RequestHandler {
  return (req, res, next) => {
    handler(req, res, next).catch(next);
  };
}
