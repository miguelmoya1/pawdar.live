import { NotificationDto } from '@pawdar/shared';
import { NotificationEntity } from '../entities/notification.entity';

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

const isNotificationDoc = (obj: unknown): obj is NotificationDto => {
  return (
    typeof obj === 'object' &&
    obj !== null &&
    'type' in obj &&
    'message' in obj &&
    'createdAt' in obj &&
    'isRead' in obj
  );
};

export function mapNotificationToEntity(doc: unknown, id: string): NotificationEntity {
  if (!isNotificationDoc(doc)) {
    throw new TypeError('INVALID_NOTIFICATION_DATA');
  }

  return NotificationEntity.from({
    uid: id,
    type: doc.type,
    message: doc.message,
    createdAt: parseDate(doc.createdAt),
    petId: doc.petId ?? null,
    isRead: doc.isRead,
  });
}
