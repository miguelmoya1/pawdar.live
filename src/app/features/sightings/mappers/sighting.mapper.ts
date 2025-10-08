import { GeoPoint, Timestamp } from '@angular/fire/firestore';
import { SightingEntity } from '../entities/sighting.entity';

type FirestoreSighting = {
  readonly reporterId: string;
  readonly reporterName: string;
  readonly message: string;
  readonly location: GeoPoint;
  readonly createdAt: Timestamp;
};

const isFirestoreSighting = (obj: unknown): obj is FirestoreSighting => {
  if (typeof obj !== 'object' || obj === null) return false;
  const dto = obj as Record<string, unknown>;
  return (
    typeof dto['reporterId'] === 'string' &&
    typeof dto['reporterName'] === 'string' &&
    typeof dto['message'] === 'string' &&
    dto['location'] instanceof GeoPoint
  );
};

export const mapSightingToEntity = (data: unknown, uid: string) => {
  if (!isFirestoreSighting(data)) {
    console.error('Invalid data structure for Sighting:', data);
    throw new TypeError('Invalid data for Sighting');
  }

  return SightingEntity.from({
    uid,
    reporterId: data.reporterId,
    reporterName: data.reporterName,
    message: data.message,
    location: data.location,
    createdAt: data.createdAt,
  } as any);
};

export const mapCreateToFirestore = (input: {
  reporterId: string;
  reporterName: string;
  message: string;
  location: { lat: number; lng: number };
}): FirestoreSighting => {
  return {
    reporterId: input.reporterId,
    reporterName: input.reporterName,
    message: input.message,
    location: new GeoPoint(input.location.lat, input.location.lng),
    createdAt: Timestamp.now(),
  } as FirestoreSighting;
};
