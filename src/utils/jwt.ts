import jwt, { type SignOptions } from 'jsonwebtoken';
import { env } from '../config/env';
import type { JwtPayload } from '../types/jwt.types';
import { UnauthorizedError } from './ApiError';

type ExpiresIn = NonNullable<SignOptions['expiresIn']>;

export function signToken(payload: JwtPayload): string {
  const options: SignOptions = {
    expiresIn: env.jwtExpiresIn as ExpiresIn,
  };
  return jwt.sign(payload, env.jwtSecret, options);
}

export function verifyToken(token: string): JwtPayload {
  try {
    return jwt.verify(token, env.jwtSecret) as JwtPayload;
  } catch {
    throw new UnauthorizedError('Invalid or expired token');
  }
}
