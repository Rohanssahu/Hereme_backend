import type { Request, Response } from 'express';
import { sendResponse } from '../utils/ApiResponse';
import { getDatabaseState } from '../config/database';

export function getHealth(_req: Request, res: Response): void {
  sendResponse(
    res,
    200,
    {
      uptimeSeconds: Math.floor(process.uptime()),
      timestamp: new Date().toISOString(),
      database: getDatabaseState(),
    },
    'Service is healthy',
  );
}
