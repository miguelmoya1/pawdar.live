import { Injectable } from '@angular/core';
import { executeMutation } from '@angular/fire/data-connect';
import { deletePetRef } from '@dataconnect/generated';

@Injectable({ providedIn: 'root' })
export class DeletePetServiceImpl {
  async delete(petId: string): Promise<void> {
    await executeMutation(deletePetRef({ petId }));
  }
}
