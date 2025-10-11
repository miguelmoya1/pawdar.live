import { db } from "./db";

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

const createNotification = async (
  ownerId: string,
  not: CreateNotificationParams,
) => {
  try {
    const collection = db.collection(`users/${ownerId}/notifications`);
    const created = await collection.add(not);

    return { id: created.id, data: not as NotificationEntity };
  } catch (e) {
    return null;
  }
};

export { createNotification, type CreateNotificationParams };
