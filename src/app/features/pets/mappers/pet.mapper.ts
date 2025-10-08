import { GeoPoint, Timestamp } from '@angular/fire/firestore';
import type { PetDocument } from '../dto/pet-document.dto';
import { Pet, PetEntity } from '../entities/pet.entity';

type FirestorePet = PetDocument & {
  readonly imagesUrl?: unknown;
  readonly isUnderReview?: unknown;
  readonly geohash?: unknown;
  readonly location?: unknown;
  readonly deletedAt?: unknown;
};

const isFirestorePet = (obj: unknown): obj is FirestorePet => {
  if (typeof obj !== 'object' || obj === null) {
    return false;
  }

  const dto = obj as Record<string, unknown>;

  const name = dto['name'];
  const ownerId = dto['ownerId'];
  const createdAt = dto['createdAt'];

  return (
    typeof name === 'string' &&
    typeof ownerId === 'string' &&
    createdAt instanceof Timestamp &&
    typeof dto['description'] === 'string'
  );
};

const ensureImages = (value: unknown) =>
  Array.isArray(value) ? (value.filter((item) => typeof item === 'string') as string[]) : [];

const ensureGeoPoint = (value: unknown) => (value instanceof GeoPoint ? value : null);

const ensureTimestamp = (value: unknown) => (value instanceof Timestamp ? value : null);

/**
 * The uid is the collection id in Firestore.
 */
export const mapPetToEntity = (data: unknown, uid: string) => {
  if (!isFirestorePet(data)) {
    console.error('Invalid data structure for Pet:', data);
    throw new TypeError('Invalid data structure received. Cannot map to Pet entity.');
  }

  return PetEntity.from({
    uid: uid,
    ownerId: data.ownerId,
    name: data.name,
    description: data.description,
    type: data.type,
    birthDate: ensureTimestamp(data.birthDate),
    breed: data.breed,
    sex: data.sex,
    color: data.color,
    size: data.size,
    imagesUrl: ensureImages(data.imagesUrl),
    status: data.status,
    isUnderReview: typeof data.isUnderReview === 'boolean' ? data.isUnderReview : false,
    location: ensureGeoPoint(data.location),
    geohash: typeof data.geohash === 'string' ? data.geohash : null,
    createdAt: data.createdAt,
    lastLocationUpdate: ensureTimestamp(data.lastLocationUpdate),
    missingSince: ensureTimestamp(data.missingSince),
    deletedAt: ensureTimestamp(data.deletedAt),
  } satisfies Pet);
};
