import { apiEndpoints } from '@/core/constants';
import { httpResource } from '@angular/common/http';
import { Injectable, InjectionToken, Resource } from '@angular/core';
import { PetDto } from '@pawdar/shared';

interface Pets {
  readonly pets: Resource<PetDto[] | undefined>;
}

export const PETS = new InjectionToken<Pets>('PETS', {
  providedIn: 'root',
  factory: () => new PetsImpl(),
});

@Injectable()
class PetsImpl implements Pets {
  readonly #pets = httpResource<PetDto[]>(() => apiEndpoints.pets.nearby);

  readonly pets = this.#pets.asReadonly();
}
