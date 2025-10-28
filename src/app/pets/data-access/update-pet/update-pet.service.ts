import { inject, Injectable } from '@angular/core';
import { executeMutation } from '@angular/fire/data-connect';
import {
  markPetAsFoundRef,
  markPetAsMissingRef,
  markPetAsSafeRef,
  updatePetRef,
} from '@dataconnect/generated';
import { UPLOAD_FILE_SERVICE } from '@/shared/utils';
import { UpdatePetDto } from '@/shared/models/update-pet.dto';
import { MissingProps, UpdatePetService } from './update-pet.service.contract';

@Injectable({
  providedIn: 'root',
})
export class UpdatePetServiceImpl implements UpdatePetService {
  readonly uploadFileService = inject(UPLOAD_FILE_SERVICE);

  async update(petId: string, petData: UpdatePetDto, file?: File) {
    let imagesUrl = petData.imagesUrl;

    // Si hay archivo, primero subir la imagen
    if (file) {
      const uploadResponse = await this.uploadFileService.uploadPetImage(
        petData.ownerId ?? 'unknown',
        petId,
        file,
      );

      if (!uploadResponse) {
        throw new Error('Failed to upload pet image');
      }

      imagesUrl = [uploadResponse];
    }

    // Convertir birthDate de string ISO a formato Date (YYYY-MM-DD)
    let birthDate: string | undefined = undefined;
    if (petData.birthDate !== undefined) {
      if (petData.birthDate === null) {
        birthDate = undefined;
      } else if (typeof petData.birthDate === 'string') {
        const d = new Date(petData.birthDate);
        if (!Number.isNaN(d.getTime())) {
          birthDate = d.toISOString().split('T')[0];
        }
      }
    }

    try {
      await executeMutation(
        updatePetRef({
          petId,
          name: petData.name,
          description: petData.description,
          breed: petData.breed,
          color: petData.color,
          sex: petData.sex ? (petData.sex.toUpperCase() as any) : undefined,
          size: petData.size ? (petData.size.toUpperCase() as any) : undefined,
          type: undefined, // No permitir cambiar tipo
          birthDate,
          imagesUrl,
        }),
      );
    } catch (error) {
      console.error('Error updating pet:', error);
      throw error;
    }
  }

  async markAsMissing(petId: string, props: MissingProps) {
    try {
      await executeMutation(
        markPetAsMissingRef({
          petId,
          latitude: props.location?.lat ?? 0,
          longitude: props.location?.lng ?? 0,
        }),
      );
    } catch (error) {
      console.error('Error marking pet as missing:', error);
      throw error;
    }
  }

  async markAsFound(petId: string, props: MissingProps) {
    await executeMutation(
      markPetAsFoundRef({
        petId,
        latitude: props.location?.lat ?? 0,
        longitude: props.location?.lng ?? 0,
      }),
    );
  }

  async markAsSafe(petId: string) {
    await executeMutation(markPetAsSafeRef({ petId }));
  }
}
