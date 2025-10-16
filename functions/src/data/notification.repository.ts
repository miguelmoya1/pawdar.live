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
    const result = await createNotificationDataConnect({
      recipientId: ownerId,
      type: not.type,
      message: not.message,
      petId: not.petId,
    });

    // Return in the same format as before for compatibility
    return {
      id: result.data.notification_insert.id,
      data: {
        ...not,
        id: result.data.notification_insert.id,
      } as NotificationEntity,
    };
  } catch (e) {
    return null;
  }
};

export { createNotification, type CreateNotificationParams };
