import { GeoPoint, Timestamp } from '@angular/fire/firestore';
import { PetType } from '../../../constants/pet_type';

export interface Pet {
  readonly ownerId: string;

  readonly name: string;
  readonly type: PetType;
  readonly imagesUrl: string[];
  readonly description: string;
  readonly status: 'missing' | 'found' | 'safe' | 'archived_by_moderator';
  readonly isUnderReview: boolean;

  readonly locationMissing: GeoPoint;
  readonly lastLocation: GeoPoint;
  readonly geohash: string;

  readonly createdAt: Timestamp;
  readonly lastUpdate: Timestamp;
}
