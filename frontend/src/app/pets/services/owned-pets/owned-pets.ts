import { apiEndpoints } from '@/core/constants';
import { httpResource } from '@angular/common/http';
import { Injectable, InjectionToken, Resource } from '@angular/core';
import { PetDto } from '@pawdar/shared';

interface OwnedPets {
  readonly all: Resource<PetDto[] | undefined>;
  reload(): void;
}

@Injectable()
export class OwnedPetsImpl implements OwnedPets {
  readonly #all = httpResource<PetDto[]>(() => apiEndpoints.pets.owned);

  public readonly all = this.#all.asReadonly();

  public reload(): void {
    this.#all.reload();
  }
}

export const OWNED_PETS = new InjectionToken<OwnedPets>('OWNED_PETS', {
  providedIn: 'root',
  factory: () => new OwnedPetsImpl(),
});
