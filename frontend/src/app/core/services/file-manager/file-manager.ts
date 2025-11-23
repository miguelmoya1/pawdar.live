import { inject, Injectable, InjectionToken } from '@angular/core';
import { getDownloadURL, ref, Storage, uploadBytes } from '@angular/fire/storage';

interface FileManager {
  uploadTemp(file: File, userId: string): Promise<string>;
}

@Injectable()
class FileManagerImpl implements FileManager {
  readonly #storage = inject(Storage);

  public async uploadTemp(file: File, userId: string) {
    const path = `/users/${userId}/temp/${Date.now()}_${file.name}`;
    const storageRef = ref(this.#storage, path);

    try {
      await uploadBytes(storageRef, file);
    } catch (e) {
      try {
        console.error('Error uploading file', e);
        // TODO: Analytics
        // this.#analytics.error('storage', 'upload_bytes', e, { path });
      } catch {}
      throw e;
    }

    return await getDownloadURL(storageRef);
  }
}

export const FILE_MANAGER = new InjectionToken<FileManager>('FILE_MANAGER', {
  providedIn: 'root',
  factory: () => new FileManagerImpl(),
});
