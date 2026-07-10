import { Router } from 'express';
import healthRoutes from './health.routes';
import authRoutes from './auth.routes';

/** Aggregates all v1 route modules. Mounted at /api/v1 in app.ts. */
const router = Router();

router.use('/health', healthRoutes);
router.use('/auth', authRoutes);

export default router;
