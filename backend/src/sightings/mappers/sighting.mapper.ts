import { sightings } from '@/core';
import { Injectable } from '@nestjs/common';
import { SightingDto, UserDto } from '@pawdar/shared';
import { InferSelectModel } from 'drizzle-orm';

type Sighting = InferSelectModel<typeof sightings>;

type SightingWithUser = Sighting & {
  user: UserDto;
};

@Injectable()
export class SightingMapper {
  public toDto(sighting: SightingWithUser): SightingDto {
    return {
      id: sighting.id,
      petId: sighting.petId,
      message: sighting.message,
      latitude: sighting.latitude,
      longitude: sighting.longitude,
      createdAt: sighting.createdAt,
      userId: sighting.userId,
      user: sighting.user,
    };
  }
}
