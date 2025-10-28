import { computed, inject, Injectable, resource } from '@angular/core';
import { executeQuery } from '@angular/fire/data-connect';
import { getMyPetsRef } from '@dataconnect/generated';
import { inject, Injectable, resource, signal } from '@angular/core';
import { collection, collectionSnapshots, Firestore, orderBy, query, where } from '@angular/fire/firestore';
import { toObservable } from '@angular/core/rxjs-interop';
import { AUTH_SERVICE } from '../../../core';
import { mapPetToEntity } from '@/shared/models/mappers/pet.mapper';
import { OwnerPetService } from './owner-pet.service.contract';

@Injectable()
export class OwnerPetServiceImpl implements OwnerPetService {
  readonly #authService = inject(AUTH_SERVICE);

  readonly #userId = computed(() => {
    if (!this.#authService.userResource.hasValue()) {
      return null;
    }

    return this.#authService.userResource.value()?.uid ?? null;
  });

  readonly #petsResource = resource({
    params: () => ({
      ownerId: this.#userId(),
    }),
    loader: async ({ params }) => {
      const { ownerId } = params;

      if (!ownerId) {
        console.warn('No ownerId provided, returning empty pets list.');
        return undefined;
      }

      const { data } = await executeQuery(getMyPetsRef({ ownerId }));

      return data.pets.map((doc) => mapPetToEntity(doc, doc.id));
    },
  });

  public readonly petsResource = this.#petsResource.asReadonly();

  public reload() {
    this.#petsResource.reload();
  }
}
