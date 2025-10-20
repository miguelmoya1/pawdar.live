import { getDatabase } from 'firebase-admin/database';
import { createNotification as createNotificationDataConnect } from './dataconnect';

type CreateNotificationParams = {
  type: string;
  message: string;
  createdAt: FirebaseFirestore.Timestamp | FirebaseFirestore.FieldValue;
  petId?: string;
  isRead?: boolean;
};

type NotificationEntity = CreateNotificationParams & {
  id: string;
};

const createNotification = async (ownerId: string, not: CreateNotificationParams) => {
  try {
    // 1. Create in DataConnect (for persistent storage & queries)
    const result = await createNotificationDataConnect({
      recipientId: ownerId,
      type: not.type,
      message: not.message,
      petId: not.petId,
    });

    const notificationId = result.data.notification_insert.id;

    // 2. Write to Realtime Database (for real-time updates)
    const db = getDatabase();
    const notificationData = {
      id: notificationId,
      type: not.type,
      message: not.message,
      petId: not.petId || null,
      isRead: not.isRead || false,
      createdAt: Date.now(), // Use timestamp for Realtime DB
    };

    await db.ref(`notifications/${ownerId}/${notificationId}`).set(notificationData);

    // Return in the same format as before for compatibility
    return {
      id: notificationId,
      data: {
        ...not,
        id: notificationId,
      } as NotificationEntity,
    };
  } catch (e) {
    console.error('Failed to create notification:', e);
    return null;
  }
};

export { createNotification, type CreateNotificationParams };
