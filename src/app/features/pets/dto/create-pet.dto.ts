import { PetSex, PetSize, PetType } from '../../../constants/pet_type';

export type CreatePetDto = {
  readonly name: string;
  readonly birthDate: string;
  readonly breed: string;
  readonly sex: PetSex;
  readonly color: string;
  readonly size: PetSize;
  readonly type: PetType;
  readonly description: string;
};
