import { Timestamp } from '@angular/fire/firestore';
import type { GetMyNotificationsData } from '@dataconnect/generated';
import { NotificationEntity } from '../entities/notification.entity';

type NotificationDoc = GetMyNotificationsData['notifications'][number];

function parseDate(value: unknown): Timestamp {
  if (value instanceof Date) {
    return Timestamp.fromDate(value);
  }
  if (typeof value === 'string') {
    return Timestamp.fromDate(new Date(value));
  }
  if (value && typeof value === 'object' && 'toDate' in value) {
    return value as Timestamp;
  }
  return Timestamp.now();
}

export function mapNotificationToEntity(doc: NotificationDoc, id: string): NotificationEntity {
  return NotificationEntity.from({
    uid: id,
    type: doc.type,
    message: doc.message,
    createdAt: parseDate(doc.createdAt),
    petId: doc.pet?.id ?? undefined,
    isRead: doc.isRead,
  });
}
