import { Router } from 'express';
import { login, register } from '../controllers/auth.controller';
import { validateRequest } from '../middleware/validateRequest';
import { loginValidator, registerValidator } from '../validators/auth.validator';

const router = Router();

router.post('/register', registerValidator, validateRequest, register);
router.post('/login', loginValidator, validateRequest, login);

export default router;
