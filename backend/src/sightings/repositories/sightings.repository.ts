import { DatabaseRepository, pets, sightings } from '@/core';
import { Injectable } from '@nestjs/common';
import { InferInsertModel, eq } from 'drizzle-orm';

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

  async getPetOwnerId(petId: string) {
    const pet = await this.db.db.query.pets.findFirst({
      where: eq(pets.id, petId),
      columns: {
        ownerId: true,
      },
    });
    return pet?.ownerId;
  }

  async softDeleteByPetId(petId: string) {
    await this.db.db
      .update(sightings)
      .set({ deletedAt: new Date() })
      .where(eq(sightings.petId, petId));
  }
}
