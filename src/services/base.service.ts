import type { Types } from 'mongoose';
import type { BaseRepository } from '../repositories/base.repository';
import { NotFoundError } from '../utils/ApiError';

/**
 * Base for domain services. Delegates persistence to a repository so
 * services stay focused on business rules, not query construction.
 */
export class BaseService<TDoc> {
  constructor(protected readonly repository: BaseRepository<TDoc>) {}

  async getByIdOrThrow(id: string | Types.ObjectId, entityName = 'Resource'): Promise<TDoc> {
    const entity = await this.repository.findById(id);
    if (!entity) {
      throw new NotFoundError(`${entityName} not found`);
    }
    return entity;
  }
}
