export { PetForm } from './ui/pet-form/pet-form';

// Re-export from shared models
export type { CreatePetDto, PetDto, UpdatePetDto } from '@/shared/models';
export type { PetDocumentDto } from '@/shared/models';
export { Pet, PetEntity } from '@/shared/models';

// Data access services
export { ALL_PETS_SERVICE } from './data-access/all-pets/all-pets.service.contract';
export { CREATE_PET_SERVICE } from './data-access/create-pet/create-pet.service.contract';
export { DELETE_PET_SERVICE } from './data-access/delete-pet/delete-pet.service.contract';
export { OWNER_PET_SERVICE } from './data-access/owner-pets/owner-pet.service.contract';
export {
  PET_FORM_SERVICE,
  type PetFormFields,
} from './data-access/pet-form/pet-form.service.contract';
export { PET_SERVICE } from './data-access/pet/pet.service.contract';
export { UPDATE_PET_SERVICE } from './data-access/update-pet/update-pet.service.contract';
