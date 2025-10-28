import type { GetMyNotificationsData } from '@dataconnect/generated';
import { NotificationEntity } from '../entities/notification.entity';

type NotificationDoc = GetMyNotificationsData['notifications'][number];

function parseDate(value: unknown): Date {
  if (value instanceof Date) {
    return value;
  }
  if (typeof value === 'string') {
    return new Date(value);
  }
  if (typeof value === 'number') {
    return new Date(value);
  }
  return new Date();
}

export function mapNotificationToEntity(doc: NotificationDoc, id: string): NotificationEntity {
  return NotificationEntity.from({
    uid: id,
    type: doc.type,
    message: doc.message,
    createdAt: parseDate(doc.createdAt),
    petId: doc.pet?.id ?? null,
    isRead: doc.isRead,
  });
}
