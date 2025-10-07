import { inject, Injectable } from '@angular/core';
import { deleteDoc, doc, Firestore } from '@angular/fire/firestore';

@Injectable({ providedIn: 'root' })
export class DeletePetServiceImpl {
  readonly #firestore = inject(Firestore);

  async delete(petId: string): Promise<void> {
    const ref = doc(this.#firestore, 'pets', petId);
    await deleteDoc(ref);
  }
}
