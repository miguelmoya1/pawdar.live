import { ForbiddenException, Inject, Injectable } from '@nestjs/common';
import { CreateSightingDto } from '@pawdar/shared';
import { eq } from 'drizzle-orm';
import { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { DRIZZLE } from '../core/database/database.module';
import * as schema from '../core/database/schema';

type DrizzleDB = NodePgDatabase<typeof schema>;

@Injectable()
export class SightingsService {
  constructor(@Inject(DRIZZLE) private readonly db: DrizzleDB) {}

  async create(userId: string, createSightingDto: CreateSightingDto) {
    const pet = await this.db.query.pets.findFirst({
      where: eq(schema.pets.id, createSightingDto.petId),
      columns: {
        ownerId: true,
      },
    });

    if (pet?.ownerId === userId) {
      throw new ForbiddenException('CANNOT_REPORT_OWN_PET');
    }

    const [sighting] = await this.db
      .insert(schema.sightings)
      .values({
        petId: createSightingDto.petId,
        message: createSightingDto.message,
        latitude: createSightingDto.latitude,
        longitude: createSightingDto.longitude,
        userId,
      })
      .returning();

    return sighting;
  }
}
