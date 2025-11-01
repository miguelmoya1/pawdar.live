import { Injectable } from '@angular/core';
import { executeMutation } from '@angular/fire/data-connect';
import { deletePetRef } from '@dataconnect/generated';
import { DeletePetService } from './delete-pet.service.contract';

@Injectable()
export class DeletePetServiceImpl implements DeletePetService {
  async delete(petId: string): Promise<void> {
    await executeMutation(deletePetRef({ petId }));
  }
}
