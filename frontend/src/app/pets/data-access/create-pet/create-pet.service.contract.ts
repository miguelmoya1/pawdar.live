import { InjectionToken } from '@angular/core';
import type { CreatePetDto } from '@pawdar/shared';
import { CreatePetServiceImpl } from './create-pet.service';

export interface CreatePetService {
  readonly create: (create: CreatePetDto, file: File) => Promise<void>;
}

export const CREATE_PET_SERVICE = new InjectionToken<CreatePetService>('CREATE_PET_SERVICE', {
  providedIn: 'root',
  factory: () => new CreatePetServiceImpl(),
});
