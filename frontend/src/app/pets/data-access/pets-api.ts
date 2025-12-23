import { API_ERROR_HANDLER, apiEndpoints } from '@/api';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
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
  readonly #errorHandler = inject(API_ERROR_HANDLER);

  public async create(createPetDto: CreatePetDto) {
    try {
      return await firstValueFrom(
        this.#httpClient.post<PetDto>(apiEndpoints.pets.create, createPetDto),
      );
    } catch (error) {
      this.#errorHandler.handle(error as HttpErrorResponse);
      throw error;
    }
  }

  public async update(petId: string, updatePetDto: UpdatePetDto) {
    try {
      return await firstValueFrom(
        this.#httpClient.patch<PetDto>(apiEndpoints.pets.update(petId), updatePetDto),
      );
    } catch (error) {
      this.#errorHandler.handle(error as HttpErrorResponse);
      throw error;
    }
  }

  public async updateStatus(petId: string, updateStatusPetDto: UpdateStatusPetDto) {
    try {
      return await firstValueFrom(
        this.#httpClient.put<PetDto>(apiEndpoints.pets.updateStatus(petId), updateStatusPetDto),
      );
    } catch (error) {
      this.#errorHandler.handle(error as HttpErrorResponse);
      throw error;
    }
  }
}
