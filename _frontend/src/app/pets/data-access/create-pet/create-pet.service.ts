// import { ANALYTICS_SERVICE, UPLOAD_FILE_SERVICE } from '@/shared';
import { Injectable } from '@angular/core';
import { CreatePetService } from './create-pet.service.contract';

@Injectable()
export class CreatePetServiceImpl implements CreatePetService {
  // readonly #uploadFileService = inject(UPLOAD_FILE_SERVICE);

  public async create() {
    // TODO: Usar API
    // const tempPetId = `temp_${Date.now()}`;
    // const uploadResponse = await this.uploadFileService.uploadPetImage(ownerId, tempPetId, file);
    // if (!uploadResponse) {
    //   const err = new Error('Failed to upload pet image');
    //   this.#analytics.error('pets', 'upload_image', err);
    //   throw err;
    // }
    // // Parsear birthDate a formato Date (YYYY-MM-DD)
    // const birthDate = this.#parseBirthDate(create.birthDate);
    // // Crear el pet con la imagen ya incluida
    // const { data } = await executeMutation(
    //   createPetRef({
    //     name: create.name,
    //     description: create.description,
    //     type: create.type.toUpperCase() as any,
    //     sex: create.sex.toUpperCase() as any,
    //     size: create.size.toUpperCase() as any,
    //     imagesUrl: [uploadResponse],
    //     birthDate,
    //     breed: create.breed ?? null,
    //     color: create.color ?? null,
    //     latitude: null,
    //     longitude: null,
    //   }),
    // );
    // const petId = data.pet_insert.id;
    // this.#analytics.petCreated(petId);
    // try {
    //   this.#analytics.imageUploaded(uploadResponse);
    // } catch {}
  }
}
