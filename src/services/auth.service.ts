import { BaseService } from './base.service';
import { userRepository } from '../repositories/user.repository';
import { ConflictError, UnauthorizedError } from '../utils/ApiError';
import { signToken } from '../utils/jwt';
import type { IUser } from '../models/user.model';

interface RegisterInput {
  name: string;
  email: string;
  password: string;
}

interface LoginInput {
  email: string;
  password: string;
}

interface AuthResult {
  user: Pick<IUser, 'name' | 'email'>;
  token: string;
}

class AuthService extends BaseService<IUser> {
  constructor() {
    super(userRepository);
  }

  async register(input: RegisterInput): Promise<AuthResult> {
    const existing = await userRepository.findByEmail(input.email);
    if (existing) {
      throw new ConflictError('An account with this email already exists');
    }

    const user = await userRepository.create(input);
    const token = signToken({ sub: String(user._id), email: user.email });

    return { user: { name: user.name, email: user.email }, token };
  }

  async login(input: LoginInput): Promise<AuthResult> {
    const user = await userRepository.findByEmailWithPassword(input.email);
    if (!user) {
      throw new UnauthorizedError('Invalid email or password');
    }

    const passwordMatches = await user.comparePassword(input.password);
    if (!passwordMatches) {
      throw new UnauthorizedError('Invalid email or password');
    }

    const token = signToken({ sub: String(user._id), email: user.email });

    return { user: { name: user.name, email: user.email }, token };
  }
}

export const authService = new AuthService();
