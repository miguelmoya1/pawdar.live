import { apiEndpoints } from '@/core/constants';
import { GEOLOCATION_SERVICE } from '@/core/services';
import { httpResource } from '@angular/common/http';
import {
  inject,
  Injectable,
  InjectionToken,
  Resource,
  signal,
  WritableSignal,
} from '@angular/core';
import { PetDto } from '@pawdar/shared';

interface Pet {
  readonly current: Resource<PetDto | undefined>;
  readonly petId: WritableSignal<string | null>;
  reload(): void;
}

@Injectable()
export class PetImpl implements Pet {
  readonly #geolocation = inject(GEOLOCATION_SERVICE);

  public readonly petId = signal<string | null>(null);

  public readonly current = httpResource<PetDto>(() => {
    const id = this.petId();
    if (!id) return undefined;

    const positionResource = this.#geolocation.position;
    const position = positionResource.hasValue() ? positionResource.value() : undefined;
    const coords = position?.coords;

    if (coords) {
      return `${apiEndpoints.pets.byId(id)}?latitude=${coords.latitude}&longitude=${coords.longitude}`;
    }

    return apiEndpoints.pets.byId(id);
  });

  public reload(): void {
    this.current.reload();
  }
}

export const PET = new InjectionToken<Pet>('PET', {
  providedIn: 'root',
  factory: () => new PetImpl(),
});
