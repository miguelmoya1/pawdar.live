import { inject, Injectable, resource, signal } from '@angular/core';
import {
  collection,
  doc,
  Firestore,
  getDoc,
  getDocs,
  orderBy,
  query,
  where,
} from '@angular/fire/firestore';
import { mapSightingToEntity } from '../../mappers/sighting.mapper';
import { SightingsService } from './sightings.service.contract';

@Injectable()
export class SightingsServiceImpl implements SightingsService {
  readonly #firestore = inject(Firestore);
  readonly currentPetId = signal<string | null>(null);

  readonly #sightingsResource = resource({
    params: () => ({ petId: this.currentPetId() }),
    loader: async ({ params }) => {
      if (!params.petId) return undefined;
      const petRef = doc(this.#firestore, 'pets', params.petId);
      const petSnap = await getDoc(petRef);
      const missingSince = (petSnap.data() as any)?.missingSince ?? null;

      const sightingsCol = collection(petRef, 'sightings');
      if (!missingSince) {
        // If pet isn't missing now, show none
        return [];
      }
      const q = query(
        sightingsCol,
        where('createdAt', '>=', missingSince),
        orderBy('createdAt', 'desc'),
      );
      const snap = await getDocs(q);

      return snap.docs.map((d) => mapSightingToEntity(d.data(), d.id));
    },
  });

  public readonly sightingsResource = this.#sightingsResource.asReadonly();

  public reload() {
    this.#sightingsResource.reload();
  }
}
