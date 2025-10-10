import { GeoPoint, Timestamp } from '@angular/fire/firestore';
import { Pet, PetEntity } from '../entities/pet.entity';

const ensureImages = (value: unknown) =>
  Array.isArray(value) ? (value.filter((item) => typeof item === 'string') as string[]) : [];

const ensureGeoPoint = (value: unknown) => (value instanceof GeoPoint ? value : null);

const parseDate = (value: unknown): Timestamp | null => {
  if (value instanceof Timestamp) return value;
  if (value instanceof Date) return Timestamp.fromDate(value);
  if (typeof value === 'string') {
    try {
      return Timestamp.fromDate(new Date(value));
    } catch {
      return null;
    }
  }
  if (
    value &&
    typeof value === 'object' &&
    'toDate' in value &&
    typeof value.toDate === 'function'
  ) {
    return value as Timestamp;
  }
  return null;
};

/**
 * Maps pet data from Data Connect or Firestore to PetEntity.
 * Handles both data sources transparently.
 */
export const mapPetToEntity = (data: any, uid: string) => {
  if (!data || typeof data !== 'object') {
    console.error('Invalid data structure for Pet:', data);
    throw new TypeError('Invalid data structure received. Cannot map to Pet entity.');
  }

  // Detectar si viene de Data Connect (tiene owner.id) o Firestore (tiene ownerId directo)
  const ownerId = data.ownerId ?? data.owner?.id ?? '';

  return PetEntity.from({
    uid: uid,
    ownerId,
    name: data.name,
    description: data.description,
    type: data.type,
    birthDate: parseDate(data.birthDate),
    breed: data.breed ?? null,
    sex: data.sex,
    color: data.color ?? null,
    size: data.size,
    imagesUrl: ensureImages(data.imagesUrl),
    status: data.status,
    isUnderReview: typeof data.isUnderReview === 'boolean' ? data.isUnderReview : false,
    location: ensureGeoPoint(data.location),
    geohash: typeof data.geohash === 'string' ? data.geohash : null,
    createdAt: parseDate(data.createdAt) ?? Timestamp.now(),
    lastLocationUpdate: parseDate(data.lastLocationUpdate),
    missingSince: parseDate(data.missingSince),
    deletedAt: parseDate(data.deletedAt),
  } satisfies Pet);
};
