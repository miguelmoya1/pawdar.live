import { InjectionToken, Resource, WritableSignal } from '@angular/core';
import { SightingEntity } from '@/shared/models/entities/sighting.entity';
import { SightingsServiceImpl } from './sightings.service';

export interface SightingsService {
  readonly currentPetId: WritableSignal<string | null>;
  readonly sightingsResource: Resource<SightingEntity[] | undefined>;

  reload: () => void;
}

export const SIGHTINGS_SERVICE = new InjectionToken<SightingsService>(
  'SIGHTINGS_SERVICE',
  {
    providedIn: 'root',
    factory: () => new SightingsServiceImpl(),
  },
);
