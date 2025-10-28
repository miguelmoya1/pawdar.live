import { InjectionToken, Resource } from '@angular/core';
import { PetEntity } from '@/shared/models/entities/pet.entity';
import { AllPetsServiceImpl } from './all-pets.service';

export interface AllPetsService {
  readonly petsResource: Resource<PetEntity[] | undefined>;
  reload(): void;
}

export const ALL_PETS_SERVICE = new InjectionToken<AllPetsService>(
  'ALL_PETS_SERVICE',
  {
    providedIn: 'root',
    factory: () => new AllPetsServiceImpl(),
  },
);
