import type { Response } from 'express';
import type { ApiSuccessBody } from '../types/api-response.types';

/**
 * Sends a consistently shaped success response so every endpoint in the API
 * returns the same envelope: { success, message, data }.
 */
export function sendResponse<T>(
  res: Response,
  statusCode: number,
  data: T,
  message = 'Success',
): Response<ApiSuccessBody<T>> {
  return res.status(statusCode).json({
    success: true,
    message,
    data,
  });
}
