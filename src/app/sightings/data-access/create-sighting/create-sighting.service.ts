import { inject, Injectable } from '@angular/core';
import { executeMutation } from '@angular/fire/data-connect';
import { Functions, httpsCallable } from '@angular/fire/functions';
import { createSightingRef } from '@dataconnect/generated';
import { inject, Injectable } from '@angular/core';
import { addDoc, collection, doc, Firestore, GeoPoint, Timestamp } from '@angular/fire/firestore';
import { Router } from '@angular/router';
import type { FirestoreSighting } from '@/shared/models';
import { AUTH_SERVICE } from '../../../core';
import { CreateSightingDto } from '@/shared/models/create-sighting.dto';
import { CreateSightingService } from './create-sighting.service.contract';

@Injectable()
export class CreateSightingServiceImpl implements CreateSightingService {
  readonly #authService = inject(AUTH_SERVICE);
  readonly #functions = inject(Functions);

  async create(create: CreateSightingDto): Promise<void> {
    const user = this.#authService.userResource.value();
    if (!user) throw new Error('Must be signed in to create a sighting');

    const { petId, message, location } = create;

    // Create sighting in Data Connect
    const result = await executeMutation(
      createSightingRef({
        petId,
        message,
        latitude: location.lat,
        longitude: location.lng,
      }),
    );

    // Trigger notification function (fire and forget - don't block UI)
    const sightingId = result.data.sighting_insert.id;
    const onSightingCreated = httpsCallable<{ sightingId: string }, { success: boolean }>(
      this.#functions,
      'onSightingCreated',
    );

    onSightingCreated({ sightingId }).catch((error) =>
      console.error('Failed to send sighting notification:', error),
    );
  }
}
