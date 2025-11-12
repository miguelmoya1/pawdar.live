import { PetDto } from '@pawdar/shared';
import { PetEntity } from '../entities/pet.entity';

const isPetData = (obj: unknown): obj is PetDto => {
  return (
    typeof obj === 'object' &&
    obj !== null &&
    'name' in obj &&
    typeof obj.name === 'string' &&
    'description' in obj &&
    typeof obj.description === 'string' &&
    'type' in obj &&
    'sex' in obj &&
    'status' in obj &&
    'size' in obj
  );
};

export const mapPetToEntity = (data: unknown) => {
  if (!isPetData(data)) {
    throw new TypeError('INVALID_PET_DATA');
  }

  return PetEntity.from(data);
};

export const mapPetsToEntities = (dataArray: unknown) => {
  if (!Array.isArray(dataArray)) {
    throw new TypeError('INVALID_PETS_DATA_ARRAY');
  }

  return dataArray.map(mapPetToEntity);
};
