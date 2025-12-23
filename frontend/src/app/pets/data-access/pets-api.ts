import { apiEndpoints } from '@/core/constants';
import { HttpClient } from '@angular/common/http';
import { inject, Injectable, InjectionToken } from '@angular/core';
import { CreatePetDto, PetDto, UpdatePetDto, UpdateStatusPetDto } from '@pawdar/shared';
import { firstValueFrom } from 'rxjs';

interface PetsApi {
  create(createPetDto: CreatePetDto): Promise<PetDto>;
  update(petId: string, updatePetDto: UpdatePetDto): Promise<PetDto>;
  updateStatus(petId: string, updateStatusPetDto: UpdateStatusPetDto): Promise<PetDto>;
}

export const PETS_API = new InjectionToken<PetsApi>('PETS_API', {
  providedIn: 'root',
  factory: () => new PetsApiImpl(),
});

@Injectable()
class PetsApiImpl implements PetsApi {
  readonly #httpClient = inject(HttpClient);

  public async create(createPetDto: CreatePetDto) {
    return await firstValueFrom(
      this.#httpClient.post<PetDto>(apiEndpoints.pets.create, createPetDto),
    );
  }

  public async update(petId: string, updatePetDto: UpdatePetDto) {
    return await firstValueFrom(
      this.#httpClient.patch<PetDto>(apiEndpoints.pets.update(petId), updatePetDto),
    );
  }

  public async updateStatus(petId: string, updateStatusPetDto: UpdateStatusPetDto) {
    return await firstValueFrom(
      this.#httpClient.put<PetDto>(apiEndpoints.pets.updateStatus(petId), updateStatusPetDto),
    );
  }
}
