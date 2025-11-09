import { Injectable } from '@angular/core';
import { DeletePetService } from './delete-pet.service.contract';

@Injectable()
export class DeletePetServiceImpl implements DeletePetService {
  async delete(petId: string): Promise<void> {
    // await executeMutation(deletePetRef({ petId }));
  }
}
