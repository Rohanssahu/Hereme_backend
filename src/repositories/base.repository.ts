import type { Model, ProjectionType, QueryFilter, Types, UpdateQuery } from 'mongoose';

/**
 * Thin generic wrapper around a Mongoose Model. Concrete repositories extend
 * this to get standard CRUD without re-implementing it, while still being
 * free to add domain-specific queries of their own.
 */
export class BaseRepository<TDoc, TModel extends Model<TDoc> = Model<TDoc>> {
  constructor(protected readonly model: TModel) {}

  async create(data: Partial<TDoc>): Promise<TDoc> {
    const created = await this.model.create(data);
    return created.toObject() as TDoc;
  }

  async findById(id: string | Types.ObjectId, projection?: ProjectionType<TDoc>): Promise<TDoc | null> {
    return this.model.findById(id, projection).lean<TDoc>().exec();
  }

  async findOne(filter: QueryFilter<TDoc>, projection?: ProjectionType<TDoc>): Promise<TDoc | null> {
    return this.model.findOne(filter, projection).lean<TDoc>().exec();
  }

  async findMany(filter: QueryFilter<TDoc> = {}): Promise<TDoc[]> {
    return this.model.find(filter).lean<TDoc[]>().exec();
  }

  async updateById(id: string | Types.ObjectId, update: UpdateQuery<TDoc>): Promise<TDoc | null> {
    return this.model.findByIdAndUpdate(id, update, { new: true }).lean<TDoc>().exec();
  }

  async deleteById(id: string | Types.ObjectId): Promise<TDoc | null> {
    return this.model.findByIdAndDelete(id).lean<TDoc>().exec();
  }
}
