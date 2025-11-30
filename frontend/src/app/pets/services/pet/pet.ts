import { httpResource, HttpResourceRef } from '@angular/common/http';
import { Injectable, InjectionToken, Signal } from '@angular/core';
import { PetDto } from '@pawdar/shared';

interface Pet {
  getCurrent(petId: Signal<string>): HttpResourceRef<PetDto | undefined>;
}

@Injectable()
export class PetImpl implements Pet {
  public getCurrent(petId: Signal<string>) {
    return httpResource<PetDto>(() => `/pets/${petId()}`);
  }
}

export const PET = new InjectionToken<Pet>('PET', {
  providedIn: 'root',
  factory: () => new PetImpl(),
});
