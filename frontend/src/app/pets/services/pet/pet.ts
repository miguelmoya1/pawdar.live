import { httpResource } from '@angular/common/http';
import { Injectable, InjectionToken, Resource, signal, WritableSignal } from '@angular/core';
import { PetDto } from '@pawdar/shared';

interface Pet {
  readonly current: Resource<PetDto | undefined>;
  readonly petId: WritableSignal<string | null>;
}

@Injectable()
export class PetImpl implements Pet {
  public readonly petId = signal<string | null>(null);

  public readonly current = httpResource<PetDto>(() => {
    const id = this.petId();
    return id ? `/pets/${id}` : undefined;
  });
}

export const PET = new InjectionToken<Pet>('PET', {
  providedIn: 'root',
  factory: () => new PetImpl(),
});
