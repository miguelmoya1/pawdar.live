import { inject, Injectable } from '@angular/core';
import { addDoc, collection, doc, Firestore } from '@angular/fire/firestore';
import { AUTH_SERVICE } from '../../../auth';
import { CreateSightingDto } from '../../dto/create-sighting.dto';
import { mapCreateToFirestore } from '../../mappers/sighting.mapper';
import { CreateSightingService } from './create-sighting.service.contract';

@Injectable()
export class CreateSightingServiceImpl implements CreateSightingService {
  readonly #firestore = inject(Firestore);
  readonly #authService = inject(AUTH_SERVICE);

  async create(create: CreateSightingDto): Promise<void> {
    const user = this.#authService.userResource.value();
    if (!user) throw new Error('Must be signed in to create a sighting');

    const { petId, message, location } = create;

    const reporterName = create.reporterName ?? user.username ?? 'Anonymous';

    const fsData = mapCreateToFirestore({
      reporterId: user.uid,
      reporterName,
      message,
      location,
    });

    const petRef = doc(this.#firestore, 'pets', petId);
    const sightingsCol = collection(petRef, 'sightings');

    await addDoc(sightingsCol, fsData as any);
  }
}
