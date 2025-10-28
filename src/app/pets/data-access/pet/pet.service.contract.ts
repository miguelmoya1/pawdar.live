import { InjectionToken, Resource, WritableSignal } from '@angular/core';
import { PetEntity } from '@/shared/models/entities/pet.entity';
import { PetServiceImpl } from './pet.service';

export interface PetService {
  readonly currentPetId: WritableSignal<string | null>;
  readonly petResource: Resource<PetEntity | undefined>;

  reload: () => Promise<void>;
}

export const PET_SERVICE = new InjectionToken<PetService>('PET_SERVICE', {
  providedIn: 'root',
  factory: () => new PetServiceImpl(),
});
