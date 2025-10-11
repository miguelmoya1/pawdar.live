import { GeoPoint, Timestamp } from '@angular/fire/firestore';
import type { WithFieldValue } from 'firebase/firestore';
import { PetSex, PetSize, PetStatus, PetType } from '../../../constants/pet_type';

export type PetDocument = {
  readonly ownerId: string;
  readonly name: string;
  readonly description: string;
  readonly type: PetType;
  readonly breed: string;
  readonly color: string;
  readonly size: PetSize;
  readonly sex: PetSex;
  readonly birthDate: Timestamp;
  readonly status: PetStatus;
  readonly createdAt: Timestamp;
  readonly imagesUrl: string[] | null;
  readonly isUnderReview: boolean | null;
  readonly location: GeoPoint | null;
  readonly geohash: string | null;
  readonly lastLocationUpdate: Timestamp | null;
  readonly missingSince: Timestamp | null;
  readonly deletedAt: Timestamp | null;
};

export type CreatePetDocument = WithFieldValue<PetDocument>;
