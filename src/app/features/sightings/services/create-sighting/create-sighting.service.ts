import { inject, Injectable } from '@angular/core';
import { executeMutation } from '@angular/fire/data-connect';
import { createSightingRef } from '@dataconnect/generated';
import { AUTH_SERVICE } from '../../../auth';
import { CreateSightingDto } from '../../dto/create-sighting.dto';
import { CreateSightingService } from './create-sighting.service.contract';

@Injectable()
export class CreateSightingServiceImpl implements CreateSightingService {
  readonly #authService = inject(AUTH_SERVICE);

  async create(create: CreateSightingDto): Promise<void> {
    const user = this.#authService.userResource.value();
    if (!user) throw new Error('Must be signed in to create a sighting');

    const { petId, message, location } = create;
    const reporterName = create.reporterName ?? user.username ?? 'Anonymous';

    await executeMutation(
      createSightingRef({
        petId,
        message,
        reporterName,
        latitude: location.lat,
        longitude: location.lng,
      }),
    );
  }
}
