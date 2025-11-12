import { Injectable, resource, signal } from '@angular/core';
import { PetService } from './pet.service.contract';

@Injectable()
export class PetServiceImpl implements PetService {
  readonly currentPetId = signal<string | null>(null);

  readonly #petResource = resource({
    params: () => ({
      petId: this.currentPetId(),
    }),
    loader: async ({ params }) => {
      if (!params.petId) {
        return undefined;
      }

      // TODO: Use API
      // const { data } = await executeQuery(
      //   getPetByIdForOwnerRef({ petId: params.petId, ownerId: params.user.uid }),
      // );
      // if (!data.pet) return undefined;
      // return mapPetToEntity(data.pet, data.pet.id);

      // const { data } = await executeQuery(getPetByIdRef({ petId: params.petId }));
      // if (!data.pet) return undefined;
      // return mapPetToEntity(data.pet, data.pet.id);
    },
  });

  public readonly petResource = this.#petResource.asReadonly();

  public async reload() {
    this.#petResource.reload();
  }
}
