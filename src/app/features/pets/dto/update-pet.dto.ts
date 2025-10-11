import { GeoPoint } from '@angular/fire/firestore';
import { PetSex, PetSize, PetStatus, PetType } from '../../../constants/pet_type';

export type UpdatePetDto = {
  readonly ownerId?: string;

  // Editable fields (all optional for partial updates)
  readonly name?: string;
  readonly birthDate?: string | null;
  readonly breed?: string | null;
  readonly sex?: PetSex;
  readonly color?: string | null;
  readonly size?: PetSize;
  readonly type?: PetType;
  readonly description?: string;

  // Images/status/location
  readonly imagesUrl?: string[];
  readonly status?: PetStatus;
  readonly isUnderReview?: boolean;
  readonly location?: GeoPoint | null;
};
