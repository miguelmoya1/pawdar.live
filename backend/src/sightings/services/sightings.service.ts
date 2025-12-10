import { ForbiddenException, Injectable } from '@nestjs/common';
import { CreateSightingDto, UserDto } from '@pawdar/shared';
import { NotificationsService } from '../../notifications/services/notifications.service';
import { SightingMapper } from '../mappers/sighting.mapper';
import { SightingsRepository } from '../repositories/sightings.repository';

@Injectable()
export class SightingsService {
  constructor(
    private readonly sightingsRepository: SightingsRepository,
    private readonly sightingMapper: SightingMapper,
    private readonly notificationsService: NotificationsService,
  ) {}

  async create(createSightingDto: CreateSightingDto, user: UserDto) {
    const ownerId = await this.sightingsRepository.getPetOwnerId(
      createSightingDto.petId,
    );

    if (ownerId === user.id) {
      throw new ForbiddenException('CANNOT_REPORT_OWN_PET');
    }

    const sighting = await this.sightingsRepository.create({
      petId: createSightingDto.petId,
      message: createSightingDto.message,
      latitude: createSightingDto.latitude,
      longitude: createSightingDto.longitude,
      userId: user.id,
    });

    if (ownerId) {
      await this.notificationsService.create({
        uid: ownerId,
        type: 'SIGHTING',
        message: 'NOTIFICATIONS.SIGHTING_CREATED',
        petId: createSightingDto.petId,
      });
    }

    return this.sightingMapper.toDto({ ...sighting, user });
  }

  async deleteByPetId(petId: string) {
    return this.sightingsRepository.softDeleteByPetId(petId);
  }
}
