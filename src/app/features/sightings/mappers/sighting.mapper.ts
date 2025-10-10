import { GeoPoint, Timestamp } from '@angular/fire/firestore';
import { SightingEntity } from '../entities/sighting.entity';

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

const parseLocation = (data: any): GeoPoint => {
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

/**
 * Maps sighting data from Data Connect or Firestore to SightingEntity.
 */
export const mapSightingToEntity = (data: any, uid: string) => {
  if (!data || typeof data !== 'object') {
    console.error('Invalid data structure for Sighting:', data);
    throw new TypeError('Invalid data for Sighting');
  }

  // Detectar reporterId: puede venir directo o de reporter.id
  const reporterId = data.reporterId ?? data.reporter?.id ?? '';
  const reporterName = data.reporterName ?? data.reporter?.username ?? 'Anonymous';

  return SightingEntity.from({
    uid,
    reporterId,
    reporterName,
    message: data.message,
    location: parseLocation(data),
    createdAt: parseDate(data.createdAt),
  } as any);
};
