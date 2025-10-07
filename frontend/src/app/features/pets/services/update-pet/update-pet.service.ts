import { inject, Injectable } from '@angular/core';
import {
  doc,
  Firestore,
  GeoPoint,
  serverTimestamp,
  Timestamp,
  updateDoc,
} from '@angular/fire/firestore';
import { PetStatus } from '../../../../constants/pet_type';
import { UPLOAD_FILE_SERVICE } from '../../../../services';
import { PetDocument } from '../../dto/pet-document.dto';
import { UpdatePetDto } from '../../dto/update-pet.dto';
import { MissingProps, UpdatePetService } from './update-pet.service.contract';

@Injectable({
  providedIn: 'root',
})
export class UpdatePetServiceImpl implements UpdatePetService {
  readonly #firestore = inject(Firestore);
  readonly uploadFileService = inject(UPLOAD_FILE_SERVICE);

  async update(petId: string, petData: UpdatePetDto, file?: File) {
    const petDocRef = doc(this.#firestore, 'pets', petId);
    const data = this.#buildUpdatePayload(petData);

    if (file) {
      const uploadResponse = await this.uploadFileService.uploadPetImage(
        petData.ownerId ?? '',
        petId,
        file,
      );

      if (!uploadResponse) {
        throw new Error('Failed to upload pet image');
      }

      return await updateDoc(petDocRef, { ...data, imagesUrl: [uploadResponse] });
    }

    try {
      return await updateDoc(petDocRef, data);
    } catch (error) {
      console.error('Error updating pet:', error);
      throw error;
    }
  }

  #buildUpdatePayload(petData: UpdatePetDto) {
    type Mutable<T> = { -readonly [K in keyof T]: T[K] };

    const petUpdateDto: Partial<Mutable<PetDocument>> = {
      name: petData.name,
      description: petData.description,
      breed: petData.breed,
      color: petData.color,
      sex: petData.sex,
      imagesUrl: petData.imagesUrl,
      size: petData.size,
    };

    // Convert ISO string -> Timestamp, allow null, drop invalid strings
    if (petData.birthDate !== undefined) {
      if (petData.birthDate === null) {
        petUpdateDto.birthDate = undefined;
      } else if (typeof petData.birthDate === 'string') {
        const d = new Date(petData.birthDate);
        if (!Number.isNaN(d.getTime())) {
          petUpdateDto.birthDate = Timestamp.fromDate(d);
        }
      }
    }

    let location: GeoPoint | null | undefined = undefined;
    let lastLocationUpdate: Timestamp | null | undefined = undefined;
    // Only include location when we also set lastLocationUpdate.
    // General edits should not touch location; specialized methods handle it.
    if (petData.location !== undefined) {
      if (
        petData.location &&
        typeof petData.location.latitude === 'number' &&
        typeof petData.location.longitude === 'number'
      ) {
        location = new GeoPoint(
          (petData.location as any).latitude,
          (petData.location as any).longitude,
        );
        lastLocationUpdate = serverTimestamp() as Timestamp;
      }
    }

    return petUpdateDto;
  }

  async markAsMissing(petId: string, props: MissingProps) {
    const location = new GeoPoint(props.location?.lat ?? 0, props.location?.lng ?? 0);

    const petDocRef = doc(this.#firestore, 'pets', petId);

    try {
      await updateDoc(petDocRef, {
        status: PetStatus.MISSING,
        location,
        lastLocationUpdate: serverTimestamp(),
      });
    } catch (error) {
      console.error('Error marking pet as missing:', error);
      throw error;
    }
  }

  async markAsFound(petId: string, props: MissingProps) {
    const location = new GeoPoint(props.location?.lat ?? 0, props.location?.lng ?? 0);

    const petDocRef = doc(this.#firestore, 'pets', petId);

    await updateDoc(petDocRef, {
      status: PetStatus.FOUND,
      location,
      lastLocationUpdate: serverTimestamp(),
    });
  }

  async markAsSafe(petId: string) {
    const petDocRef = doc(this.#firestore, 'pets', petId);

    await updateDoc(petDocRef, {
      status: PetStatus.SAFE,
      location: null,
      lastLocationUpdate: serverTimestamp(),
    });
  }
}
