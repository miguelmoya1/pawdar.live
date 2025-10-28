import { InjectionToken } from '@angular/core';
import { DeletePetServiceImpl } from './delete-pet.service';

export interface DeletePetService {
  delete(petId: string): Promise<void>;
}

export const DELETE_PET_SERVICE = new InjectionToken<DeletePetService>(
  'DELETE_PET_SERVICE',
  {
    providedIn: 'root',
    factory: () => new DeletePetServiceImpl(),
  },
);
