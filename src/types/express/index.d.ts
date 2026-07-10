import type { JwtPayload } from '../jwt.types';

/**
 * Augments Express's Request type so `req.user` is available (and typed)
 * after the `authenticate` middleware runs, without a manual cast at every call site.
 */
declare global {
  namespace Express {
    interface Request {
      user?: JwtPayload;
    }
  }
}

export {};
