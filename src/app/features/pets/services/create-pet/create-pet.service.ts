import { inject, Injectable } from '@angular/core';
import { executeMutation } from '@angular/fire/data-connect';
import { createPetRef } from '@dataconnect/generated';
import { ANALYTICS_SERVICE, UPLOAD_FILE_SERVICE } from '../../../../services';
import { AUTH_SERVICE } from '../../../auth';
import { CreatePetDto } from '../../dto/create-pet.dto';
import { CreatePetService } from './create-pet.service.contract';

@Injectable()
export class CreatePetServiceImpl implements CreatePetService {
  readonly uploadFileService = inject(UPLOAD_FILE_SERVICE);
  readonly #authService = inject(AUTH_SERVICE);
  readonly #analytics = inject(ANALYTICS_SERVICE);

  public async create(create: CreatePetDto, file: File) {
    const ownerId = this.#authService.userResource.value()?.uid;

    if (!ownerId) {
      const err = new Error('Cannot create pet without authenticated user');
      this.#analytics.error('pets', 'create_missing_owner', err);
      throw err;
    }

    // Primero subir la imagen (necesitamos generar un ID temporal o usar el ownerId)
    // Para simplificar, usamos timestamp como ID temporal para la imagen
    const tempPetId = `temp_${Date.now()}`;
    const uploadResponse = await this.uploadFileService.uploadPetImage(ownerId, tempPetId, file);

    if (!uploadResponse) {
      const err = new Error('Failed to upload pet image');
      this.#analytics.error('pets', 'upload_image', err);
      throw err;
    }

    // Parsear birthDate a formato Date (YYYY-MM-DD)
    const birthDate = this.#parseBirthDate(create.birthDate);

    // Crear el pet con la imagen ya incluida
    const { data } = await executeMutation(
      createPetRef({
        name: create.name,
        description: create.description,
        type: create.type.toUpperCase() as any,
        sex: create.sex.toUpperCase() as any,
        size: create.size.toUpperCase() as any,
        imagesUrl: [uploadResponse],
        birthDate,
        breed: create.breed ?? null,
        color: create.color ?? null,
        geohash: null,
        latitude: null,
        longitude: null,
      }),
    );

    const petId = data.pet_insert.id;
    this.#analytics.petCreated(petId);

    try {
      this.#analytics.imageUploaded(uploadResponse);
    } catch {}
  }

  #parseBirthDate(birthDate: string | undefined): string | null {
    if (!birthDate) {
      return null;
    }

    const parsed = new Date(birthDate);
    if (Number.isNaN(parsed.getTime())) {
      return null;
    }

    // Convertir a formato YYYY-MM-DD
    return parsed.toISOString().split('T')[0];
  }
}
