import { HttpClient } from '@angular/common/http';
import { inject, Injectable, InjectionToken } from '@angular/core';
import { CreatePetDto, PetDto, UpdatePetDto } from '@pawdar/shared';
import { firstValueFrom } from 'rxjs';

interface PetsApi {
  create(createPetDto: CreatePetDto): Promise<PetDto>;
  update(petId: string, updatePetDto: UpdatePetDto): Promise<PetDto>;
}

export const PETS_API = new InjectionToken<PetsApi>('PETS_API', {
  providedIn: 'root',
  factory: () => new PetsApiImpl(),
});

@Injectable()
class PetsApiImpl implements PetsApi {
  readonly #httpClient = inject(HttpClient);

  public async create(createPetDto: CreatePetDto) {
    return await firstValueFrom(this.#httpClient.post<PetDto>('/pets', createPetDto));
  }

  public async update(petId: string, updatePetDto: UpdatePetDto) {
    return await firstValueFrom(this.#httpClient.patch<PetDto>(`/pets/${petId}`, updatePetDto));
  }
}
