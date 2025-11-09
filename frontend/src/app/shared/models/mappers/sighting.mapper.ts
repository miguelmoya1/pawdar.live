import { GeoPoint, Timestamp } from '@angular/fire/firestore';
import { SightingEntity } from '../entities/sighting.entity';

interface SightingData {
  reporterId?: string;
  reporter?: { id?: string; username?: string };
  message: string;
  location?: GeoPoint;
  latitude?: number;
  longitude?: number;
  createdAt?: unknown;
}

const parseDate = (value: unknown): Timestamp => {
  if (value instanceof Timestamp) return value;
  if (value instanceof Date) return Timestamp.fromDate(value);
  if (typeof value === 'string') {
    try {
      return Timestamp.fromDate(new Date(value));
    } catch {
      return Timestamp.now();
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
  return Timestamp.now();
};

const parseLocation = (data: SightingData): GeoPoint => {
  // Si ya es un GeoPoint, devolverlo
  if (data.location instanceof GeoPoint) {
    return data.location;
  }
  // Si viene de Data Connect, tiene latitude/longitude separados
  if (typeof data.latitude === 'number' && typeof data.longitude === 'number') {
    return new GeoPoint(data.latitude, data.longitude);
  }
  // Fallback
  return new GeoPoint(0, 0);
};

const isSightingData = (obj: unknown): obj is SightingData => {
  return (
    typeof obj === 'object' && obj !== null && 'message' in obj && typeof obj.message === 'string'
  );
};

/**
 * Maps sighting data from Data Connect or Firestore to SightingEntity.
 */
export const mapSightingToEntity = (data: unknown, uid: string) => {
  if (!isSightingData(data)) {
    throw new TypeError('INVALID_SIGHTING_DATA');
  }

  return SightingEntity.from({
    uid,
    reporter: {
      id: data.reporterId ?? data.reporter?.id ?? '',
      username: data.reporter?.username ?? 'Anonymous',
    },
    message: data.message,
    location: parseLocation(data),
    createdAt: parseDate(data.createdAt),
  } as any);
};
