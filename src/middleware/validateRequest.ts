import type { NextFunction, Request, Response } from 'express';
import { validationResult } from 'express-validator';
import { BadRequestError } from '../utils/ApiError';

/**
 * Runs after express-validator chains have executed on a route. Collects any
 * accumulated validation errors and rejects the request before it reaches
 * the controller, so controllers can assume their input is already valid.
 */
export function validateRequest(req: Request, _res: Response, next: NextFunction): void {
  const result = validationResult(req);

  if (!result.isEmpty()) {
    throw new BadRequestError('Validation failed', result.array());
  }

  next();
}
