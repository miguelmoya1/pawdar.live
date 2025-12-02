import { Inject, Injectable } from '@nestjs/common';
import { CreateSightingDto, SightingDto } from '@pawdar/shared';
import { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { DRIZZLE } from '../core/database/database.module';
import * as schema from '../core/database/schema';

type DrizzleDB = NodePgDatabase<typeof schema>;

@Injectable()
export class SightingsService {
  constructor(@Inject(DRIZZLE) private readonly db: DrizzleDB) {}

  async create(
    userId: string,
    createSightingDto: CreateSightingDto,
  ): Promise<SightingDto> {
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
