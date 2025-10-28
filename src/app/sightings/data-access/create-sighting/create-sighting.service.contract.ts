import { InjectionToken } from '@angular/core';
import { CreateSightingDto } from '@/shared/models/create-sighting.dto';
import { CreateSightingServiceImpl } from './create-sighting.service';

export interface CreateSightingService {
  readonly create: (create: CreateSightingDto) => Promise<void>;
}

export const CREATE_SIGHTING_SERVICE =
  new InjectionToken<CreateSightingService>('CREATE_SIGHTING_SERVICE', {
    providedIn: 'root',
    factory: () => new CreateSightingServiceImpl(),
  });
