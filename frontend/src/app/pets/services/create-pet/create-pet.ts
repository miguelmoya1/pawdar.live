import { inject, Injectable, InjectionToken } from '@angular/core';
import { CreatePetDto, PetDto } from '@pawdar/shared';
import { PETS_API } from '../../data-access/pets-api';

interface CreatePet {
  create(createPetDto: CreatePetDto): Promise<PetDto>;
}

@Injectable()
class CreatePetImpl implements CreatePet {
  readonly #petsApi = inject(PETS_API);

  public create(createPetDto: CreatePetDto) {
    return this.#petsApi.create(createPetDto);
  }
}

export const CREATE_PET = new InjectionToken<CreatePet>('CREATE_PET', {
  providedIn: 'root',
  factory: () => new CreatePetImpl(),
});
