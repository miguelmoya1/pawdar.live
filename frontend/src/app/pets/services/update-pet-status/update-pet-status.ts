import { inject, Injectable, InjectionToken } from '@angular/core';
import { PetDto, UpdateStatusPetDto } from '@pawdar/shared';
import { PETS_API } from '../../data-access/pets-api';

interface UpdatePetStatus {
  updateStatus(petId: string, data: UpdateStatusPetDto): Promise<PetDto>;
}

@Injectable()
class UpdatePetStatusImpl implements UpdatePetStatus {
  readonly #api = inject(PETS_API);

  public async updateStatus(petId: string, data: UpdateStatusPetDto): Promise<PetDto> {
    return this.#api.updateStatus(petId, data);
  }
}

export const UPDATE_PET_STATUS = new InjectionToken<UpdatePetStatus>('UPDATE_PET_STATUS', {
  providedIn: 'root',
  factory: () => new UpdatePetStatusImpl(),
});
