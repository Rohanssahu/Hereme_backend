import type { Response } from 'express';
import { sendResponse } from '../utils/ApiResponse';

/**
 * Optional base class for controllers that want a shared `ok()` helper.
 * Controllers are free to be plain functions instead — this exists purely
 * for cases where grouping related handlers as a class reads better.
 */
export abstract class BaseController {
  protected ok<T>(res: Response, data: T, message?: string, statusCode = 200): Response {
    return sendResponse(res, statusCode, data, message);
  }
}
