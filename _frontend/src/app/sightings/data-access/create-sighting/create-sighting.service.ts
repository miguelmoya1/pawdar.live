import { Injectable } from '@angular/core';
import type { CreateSightingDto } from '@pawdar/shared';
import { CreateSightingService } from './create-sighting.service.contract';

@Injectable()
export class CreateSightingServiceImpl implements CreateSightingService {
  async create(create: CreateSightingDto) {
    const { petId, message, latitude, longitude } = create;

    // TODO: Use API
    // const result = await executeMutation(
    // createSightingRef({
    // petId,
    // message,
    // latitude,
    // longitude,
    // }),
    // );

    // Trigger notification function (fire and forget - don't block UI)
    // const sightingId = result.data.sighting_insert.id;
    // const onSightingCreated = httpsCallable<{ sightingId: string }, { success: boolean }>(
    //   this.#functions,
    //   'onSightingCreated',
    // );

    // onSightingCreated({ sightingId }).catch((error) =>
    //   console.error('Failed to send sighting notification:', error),
    // );
  }
}
