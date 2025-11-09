import { Injectable, resource, signal } from '@angular/core';
import { SightingsService } from './sightings.service.contract';

@Injectable()
export class SightingsServiceImpl implements SightingsService {
  readonly currentPetId = signal<string | null>(null);

  readonly #sightingsResource = resource({
    params: () => ({ petId: this.currentPetId() }),
    loader: async ({ params }) => {
      if (!params.petId) return undefined;

      // TODO: Implement API
      // const { data } = await executeQuery(getSightingsByPetRef({ petId: params.petId }));

      // return data.sightings.map((d) => mapSightingToEntity(d, d.id));
    },
  });

  public readonly sightingsResource = this.#sightingsResource.asReadonly();

  public reload() {
    this.#sightingsResource.reload();
  }
}
