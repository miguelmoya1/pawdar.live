import { inject, Injectable } from '@angular/core';
import {
  addDoc,
  collection,
  Firestore,
  serverTimestamp,
  Timestamp,
  updateDoc,
} from '@angular/fire/firestore';
import { PetStatus } from '../../../../constants/pet_type';
import { ANALYTICS_SERVICE, UPLOAD_FILE_SERVICE } from '../../../../services';
import { AUTH_SERVICE } from '../../../auth';
import { CreatePetDto } from '../../dto/create-pet.dto';
import type { CreatePetDocument } from '../../dto/pet-document.dto';
import { CreatePetService } from './create-pet.service.contract';

@Injectable()
export class CreatePetServiceImpl implements CreatePetService {
  readonly #firestore = inject(Firestore);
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

    const petCollection = collection(this.#firestore, 'pets');
    const payload = this.#buildCreatePayload(create, ownerId);
    const petDocRef = await addDoc(petCollection, payload);

    const petId = petDocRef.id;
    this.#analytics.petCreated(petId);

    const uploadResponse = await this.uploadFileService.uploadPetImage(ownerId, petId, file);

    if (!uploadResponse) {
      const err = new Error('Failed to upload pet image');
      this.#analytics.error('pets', 'upload_image', err, { pet_id: petId });
      throw err;
    }

    try {
      await updateDoc(petDocRef, {
        imagesUrl: [uploadResponse],
      });
    } catch (e) {
      this.#analytics.error('pets', 'attach_image_url', e, {
        pet_id: petId,
      });
      console.error('Failed to attach image URL to pet', e);
      throw e;
    }

    try {
      this.#analytics.imageUploaded(uploadResponse);
    } catch {}
  }

  #buildCreatePayload(create: CreatePetDto, ownerId: string) {
    const status = PetStatus.SAFE;

    return {
      ownerId,
      name: create.name,
      description: create.description,
      type: create.type,
      breed: create.breed,
      color: create.color,
      size: create.size,
      sex: create.sex,
      birthDate: this.#parseBirthDate(create.birthDate),
      status,
      createdAt: serverTimestamp(),
      deletedAt: null,
    } satisfies CreatePetDocument;
  }

  #parseBirthDate(birthDate: string | undefined): Timestamp {
    if (!birthDate) {
      return serverTimestamp() as Timestamp;
    }

    const parsed = new Date(birthDate);
    if (Number.isNaN(parsed.getTime())) {
      return serverTimestamp() as Timestamp;
    }

    return Timestamp.fromDate(parsed);
  }
}
