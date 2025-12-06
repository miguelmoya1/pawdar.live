import { inject, Injectable, InjectionToken } from '@angular/core';
import { PetDto, UpdatePetDto } from '@pawdar/shared';
import { PETS_API } from '../../data-access/pets-api';

interface UpdatePet {
  update(petId: string, data: UpdatePetDto): Promise<PetDto>;
}

@Injectable()
class UpdatePetImpl implements UpdatePet {
  readonly #api = inject(PETS_API);

  public async update(petId: string, data: UpdatePetDto): Promise<PetDto> {
    return this.#api.update(petId, data);
  }
}

export const UPDATE_PET = new InjectionToken<UpdatePet>('UPDATE_PET', {
  providedIn: 'root',
  factory: () => new UpdatePetImpl(),
});
