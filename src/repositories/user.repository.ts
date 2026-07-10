import { UserModel, type IUser, type UserDocument, type UserModelType } from '../models/user.model';
import { BaseRepository } from './base.repository';

class UserRepository extends BaseRepository<IUser, UserModelType> {
  constructor() {
    super(UserModel);
  }

  async findByEmail(email: string): Promise<IUser | null> {
    return this.model.findOne({ email }).lean<IUser>().exec();
  }

  /** Password has `select: false` on the schema, so auth flows opt in explicitly. */
  async findByEmailWithPassword(email: string): Promise<UserDocument | null> {
    return this.model.findOne({ email }).select('+password').exec();
  }
}

export const userRepository = new UserRepository();
