import type { Request, Response } from 'express';
import { catchAsync } from '../utils/catchAsync';
import { sendResponse } from '../utils/ApiResponse';
import { authService } from '../services/auth.service';

export const register = catchAsync(async (req: Request, res: Response) => {
  const { name, email, password } = req.body as { name: string; email: string; password: string };
  const result = await authService.register({ name, email, password });
  sendResponse(res, 201, result, 'Account created successfully');
});

export const login = catchAsync(async (req: Request, res: Response) => {
  const { email, password } = req.body as { email: string; password: string };
  const result = await authService.login({ email, password });
  sendResponse(res, 200, result, 'Logged in successfully');
});
