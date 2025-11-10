import { AUTH } from '@/core/data-access';
import { NotificationEntity } from '@/shared';
import { computed, inject, Injectable, resource, ResourceStreamItem, signal } from '@angular/core';
// import { Database, ref as dbRef, onValue } from '@angular/fire/database';
import { NotificationsService } from './notifications.service.contract';

@Injectable()
export class NotificationsServiceImpl implements NotificationsService {
  // readonly #database = inject(Database);

  // Real-time notifications using resource with stream
  public readonly notificationsResource = resource<NotificationEntity[], string | null>({
    // params: () => this.#auth.userResource.value()?.uid ?? null,
    stream: async ({ params: uid }) => {
      // Create a writable signal for the stream that emits ResourceStreamItem
      const streamSignal = signal<ResourceStreamItem<NotificationEntity[]>>({ value: [] });

      if (!uid) {
        return streamSignal;
      }

      return streamSignal;
      // TODO: Implement API

      // Listen to Realtime Database changes
      // const notificationsRef = dbRef(this.#database, `notifications/${uid}`);
      // onValue(
      //   notificationsRef,
      //   (snapshot) => {
      //     const data = snapshot.val();
      //     if (!data) {
      //       streamSignal.set({ value: [] });
      //       return;
      //     }

      //     // Convert object to array and sort by createdAt descending
      //     const notifications: NotificationEntity[] = Object.entries(data)
      //       .map(([id, not]: [string, any]) => ({
      //         uid: id,
      //         type: not.type,
      //         message: not.message,
      //         petId: not.petId || null,
      //         isRead: not.isRead || false,
      //         createdAt: new Date(not.createdAt),
      //       }))
      //       .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());

      //     streamSignal.set({ value: notifications });
      //   },
      //   (error) => {
      //     console.error('[NotificationsService] Realtime DB error:', error);
      //     streamSignal.set({ error: error as Error });
      //   },
      // );

      // // Return the signal - Angular's resource will handle cleanup
      // return streamSignal;
    },
    defaultValue: [],
  });

  public readonly notifications = computed(() => this.notificationsResource.value() ?? []);
  public readonly latest5 = computed(() => this.notifications().slice(0, 5));
  public readonly unreadCount = computed(
    () => this.notifications().filter((n) => !n.isRead).length,
  );

  async markAsRead(ids: string[]): Promise<void> {
    // TODO: Implement API
    // const uid = this.#uid();
    // if (!uid) return;
    // try {
    //   // Update in DataConnect (persistent storage)
    //   for (const id of ids) {
    //     await executeMutation(markNotificationAsReadRef({ notificationId: id }));
    //   }
    //   // Update in Realtime Database (real-time sync)
    //   const updates: Record<string, any> = {};
    //   for (const id of ids) {
    //     updates[`notifications/${uid}/${id}/isRead`] = true;
    //   }
    //   await update(dbRef(this.#database), updates);
    // } catch (err) {
    //   console.error('[NotificationsService] Failed to mark notifications as read', {
    //     ids,
    //     error: err,
    //   });
    // }
  }

  async markAllAsRead(): Promise<void> {
    // TODO: Implement API
    // const uid = this.#uid();
    // if (!uid) return;
    // try {
    //   // Update in DataConnect
    //   await executeMutation(markAllNotificationsAsReadRef({ recipientId: uid }));
    //   // Update all in Realtime Database
    //   const notifications = this.notifications();
    //   const updates: Record<string, any> = {};
    //   for (const notif of notifications) {
    //     if (!notif.isRead) {
    //       updates[`notifications/${uid}/${notif.uid}/isRead`] = true;
    //     }
    //   }
    //   if (Object.keys(updates).length > 0) {
    //     await update(dbRef(this.#database), updates);
    //   }
    // } catch (err) {
    //   console.error('[NotificationsService] Failed to mark all notifications as read', {
    //     error: err,
    //   });
    // }
  }

  reload() {
    this.notificationsResource.reload();
  }
}
