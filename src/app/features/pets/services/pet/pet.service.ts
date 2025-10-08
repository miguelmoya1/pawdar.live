import { inject, Injectable, resource, signal } from '@angular/core';
import {
  and,
  collection,
  documentId,
  Firestore,
  getDocs,
  limit,
  or,
  Query,
  query,
  where,
} from '@angular/fire/firestore';
import { AUTH_SERVICE } from '../../../auth';
import { mapPetToEntity } from '../../mappers/pet.mapper';
import { PetService } from './pet.service.contract';

@Injectable()
export class PetServiceImpl implements PetService {
  readonly #firestore = inject(Firestore);
  readonly #petCollection = collection(this.#firestore, 'pets');
  readonly currentPetId = signal<string | null>(null);
  readonly #authService = inject(AUTH_SERVICE);

  readonly #petResource = resource({
    params: () => ({
      user: this.#authService.userResource.hasValue()
        ? this.#authService.userResource.value()
        : null,
      petId: this.currentPetId(),
    }),
    loader: async ({ params }) => {
      if (!params.petId) {
        return undefined;
      }

      let queryRef: Query;

      if (params.user) {
        queryRef = query(
          this.#petCollection,
          and(
            or(
              where('status', '==', 'missing'),
              where('status', '==', 'found'),
              where('ownerId', '==', params.user.uid),
            ),
            where(documentId(), '==', params.petId),
          ),
          limit(1),
        );
      } else {
        queryRef = query(
          this.#petCollection,
          and(
            or(
              where('status', '==', 'missing'),
              where('status', '==', 'found'),
            ),
            where(documentId(), '==', params.petId),
          ),
          limit(1),
        );
      }

      const petSnapshot = await getDocs(queryRef);

      const pet = petSnapshot.docs[0];

      if (!pet) {
        return undefined;
      }

      return mapPetToEntity(pet.data(), pet.id);
    },
  });

  public readonly petResource = this.#petResource.asReadonly();

  public async reload() {
    this.#petResource.reload();
  }
}
