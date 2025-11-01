import { mapPetToEntity } from '@/shared/models';
import { inject, Injectable, resource, signal } from '@angular/core';
import { executeQuery } from '@angular/fire/data-connect';
import { getPetByIdForOwnerRef, getPetByIdRef } from '@dataconnect/generated';
import { AUTH_SERVICE } from '../../../core';
import { PetService } from './pet.service.contract';

@Injectable()
export class PetServiceImpl implements PetService {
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

      if (params.user) {
        const { data } = await executeQuery(
          getPetByIdForOwnerRef({ petId: params.petId, ownerId: params.user.uid }),
        );
        if (!data.pet) return undefined;
        return mapPetToEntity(data.pet, data.pet.id);
      } else {
        const { data } = await executeQuery(getPetByIdRef({ petId: params.petId }));
        if (!data.pet) return undefined;
        return mapPetToEntity(data.pet, data.pet.id);
      }
    },
  });

  public readonly petResource = this.#petResource.asReadonly();

  public async reload(): Promise<void> {
    // Force reload by temporarily clearing and resetting the ID
    const currentId = this.currentPetId();
    this.currentPetId.set(null);

    // Wait for next tick
    await new Promise((resolve) => setTimeout(resolve, 0));

    // Restore ID to trigger reload
    this.currentPetId.set(currentId);

    // Wait for the resource to load
    await new Promise<void>((resolve) => {
      const checkInterval = setInterval(() => {
        if (this.#petResource.hasValue() || this.#petResource.error()) {
          clearInterval(checkInterval);
          resolve();
        }
      }, 50);

      // Timeout after 5 seconds
      setTimeout(() => {
        clearInterval(checkInterval);
        resolve();
      }, 5000);
    });
  }
}
