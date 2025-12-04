import { DatabaseRepository, sightings } from '@/core';
import { Injectable } from '@nestjs/common';
import { InferInsertModel } from 'drizzle-orm';

type NewSighting = InferInsertModel<typeof sightings>;

@Injectable()
export class SightingsRepository {
  constructor(private readonly db: DatabaseRepository) {}

  async create(sighting: NewSighting) {
    const [createdSighting] = await this.db.db
      .insert(sightings)
      .values(sighting)
      .returning();

    return createdSighting;
  }
}
