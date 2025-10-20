/**
 * Daily cleanup of old notifications (>7 days).
 *
 * This function runs daily at 2:00 AM (Europe/Madrid time) to:
 * 1. Query notifications older than 7 days from DataConnect
 * 2. Delete them from Realtime Database (real-time sync)
 * 3. Delete them from DataConnect (persistent storage)
 *
 * This helps keep the Realtime Database usage low and within free tier limits.
 */

import { deleteOldNotifications, getOldNotifications } from '@dataconnect/generated';
import { getDatabase } from 'firebase-admin/database';

const onDailyNotificationsCleanup = async () => {
  try {
    // Calculate cutoff date: 7 days ago
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    const cutoffTimestamp = sevenDaysAgo.toISOString();

    // 1. Get list of old notifications from DataConnect
    const { data } = await getOldNotifications({ olderThan: cutoffTimestamp });

    if (!data.notifications || data.notifications.length === 0) {
      return;
    }

    // 2. Delete from Realtime Database (grouped by recipientId for efficiency)
    const db = getDatabase();
    const notificationsByUser = new Map<string, string[]>();

    for (const notif of data.notifications) {
      if (!notificationsByUser.has(notif.recipientId)) {
        notificationsByUser.set(notif.recipientId, []);
      }
      notificationsByUser.get(notif.recipientId)!.push(notif.id);
    }

    const realtimeDbDeletions = Array.from(notificationsByUser.entries()).map(
      async ([recipientId, notificationIds]) => {
        const updates: Record<string, null> = {};
        for (const notifId of notificationIds) {
          updates[`notifications/${recipientId}/${notifId}`] = null;
        }
        try {
          await db.ref().update(updates);
        } catch (error) {}
      },
    );

    await Promise.allSettled(realtimeDbDeletions);

    // 3. Delete from DataConnect (persistent storage)
    await deleteOldNotifications({ olderThan: cutoffTimestamp });
  } catch (error) {
    throw error; // Re-throw to mark the Cloud Function execution as failed
  }
};

export { onDailyNotificationsCleanup };
