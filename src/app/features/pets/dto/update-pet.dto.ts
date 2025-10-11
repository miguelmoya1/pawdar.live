import { GeoPoint } from '@angular/fire/firestore';
import { PetSex, PetSize, PetStatus, PetType } from '../../../constants/pet_type';

export type UpdatePetDto = {
  readonly ownerId: string | null;

  // Editable fields (all optional for partial updates)
  readonly name: string | null;
  readonly birthDate: string | null;
  readonly breed: string | null;
  readonly sex: PetSex | null;
  readonly color: string | null;
  readonly size: PetSize | null;
  readonly type: PetType | null;
  readonly description: string | null;

  // Images/status/location
  readonly imagesUrl: string[] | null;
  readonly status: PetStatus | null;
  readonly isUnderReview: boolean | null;
  readonly location: GeoPoint | null;
};
