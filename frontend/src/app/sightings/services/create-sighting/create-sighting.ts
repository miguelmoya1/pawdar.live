import { apiEndpoints } from '@/core/constants';
import { HttpClient } from '@angular/common/http';
import { inject, Injectable, InjectionToken } from '@angular/core';
import { CreateSightingDto, SightingDto } from '@pawdar/shared';
import { firstValueFrom } from 'rxjs';

export interface CreateSightingApi {
  create(sighting: CreateSightingDto): Promise<SightingDto>;
}

export const CREATE_SIGHTING_API = new InjectionToken<CreateSightingApi>('CREATE_SIGHTING_API', {
  providedIn: 'root',
  factory: () => new CreateSightingApiImpl(),
});

@Injectable()
class CreateSightingApiImpl implements CreateSightingApi {
  readonly #http = inject(HttpClient);

  async create(sighting: CreateSightingDto): Promise<SightingDto> {
    return await firstValueFrom(
      this.#http.post<SightingDto>(apiEndpoints.sightings.create, sighting),
    );
  }
}
