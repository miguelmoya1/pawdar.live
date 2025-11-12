import { inject as diInject, Injectable } from '@angular/core';
// import { deleteObject, getDownloadURL, ref, Storage, uploadBytes } from '@angular/fire/storage';
import { ANALYTICS_SERVICE } from '..';
import { UploadFileService } from './upload-file.service.contract';

@Injectable()
export class UploadFileServiceImpl implements UploadFileService {
  readonly #analytics = diInject(ANALYTICS_SERVICE);

  async uploadPetImage(userId: string, petId: string, file: File, oldImageUrl?: string) {
    if (oldImageUrl) {
      try {
        // const oldRef = ref(this.#storage, oldImageUrl);
        // await deleteObject(oldRef);
      } catch (e) {
        try {
          this.#analytics.error('storage', 'delete_old_image', e, {
            path: oldImageUrl,
          });
        } catch {}
      }
    }

    const filePath = `/users/${userId}/pets/${petId}/images/${Date.now()}_${file.name}`;
    // const storageRef = ref(this.#storage, filePath);

    try {
      // await uploadBytes(storageRef, file);
    } catch (e) {
      try {
        console.error('Error uploading file', e);
        this.#analytics.error('storage', 'upload_bytes', e, { path: filePath });
      } catch {}
      throw e;
    }

    // const url = await getDownloadURL(storageRef);
    try {
      this.#analytics.imageUploaded(filePath, file.size);
    } catch {}
    // return url;
    // TODO: use when api is ready
    return filePath;
  }
}
