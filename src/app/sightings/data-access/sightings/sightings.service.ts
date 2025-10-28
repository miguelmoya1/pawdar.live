import { Injectable, resource, signal } from '@angular/core';
import { executeQuery } from '@angular/fire/data-connect';
import { getSightingsByPetRef } from '@dataconnect/generated';
import { mapSightingToEntity } from '@/shared/models/mappers/sighting.mapper';
import { SightingsService } from './sightings.service.contract';

@Injectable()
export class SightingsServiceImpl implements SightingsService {
  readonly currentPetId = signal<string | null>(null);

  readonly #sightingsResource = resource({
    params: () => ({ petId: this.currentPetId() }),
    loader: async ({ params }) => {
      if (!params.petId) return undefined;

      const { data } = await executeQuery(getSightingsByPetRef({ petId: params.petId }));

      return data.sightings.map((d) => mapSightingToEntity(d, d.id));
    },
  });

  public readonly sightingsResource = this.#sightingsResource.asReadonly();

  public reload() {
    this.#sightingsResource.reload();
  }
}
