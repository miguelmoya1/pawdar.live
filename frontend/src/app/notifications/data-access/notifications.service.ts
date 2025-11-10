import { AUTH } from '@/core/services';
import { NotificationEntity } from '@/shared';
import { computed, inject, Injectable, resource } from '@angular/core';
// import { Database, ref as dbRef, onValue } from '@angular/fire/database';
import { NotificationsService } from './notifications.service.contract';

@Injectable()
export class NotificationsServiceImpl implements NotificationsService {
  readonly #auth = inject(AUTH);
  // readonly #database = inject(Database);

  // Real-time notifications using resource
  public readonly notificationsResource = resource<NotificationEntity[], unknown>({
    loader: async (): Promise<NotificationEntity[]> => {
      // TODO: Implement API - For now return empty array
      // Wait for auth to be ready
      if (!this.#auth.isReady()) {
        return [];
      }

      if (!this.#auth.isLogged()) {
        return [];
      }

      return [];

      // Listen to Realtime Database changes
      // const uid = this.#auth.user()?.uid;
      // if (!uid) return [];
      // const notificationsRef = dbRef(this.#database, `notifications/${uid}`);
      // return new Promise((resolve, reject) => {
      //   onValue(
      //     notificationsRef,
      //     (snapshot) => {
      //       const data = snapshot.val();
      //       if (!data) {
      //         resolve([]);
      //         return;
      //       }
      //       // Convert object to array and sort by createdAt descending
      //       const notifications: NotificationEntity[] = Object.entries(data)
      //         .map(([id, not]: [string, any]) => ({
      //           uid: id,
      //           type: not.type,
      //           message: not.message,
      //           petId: not.petId || null,
      //           isRead: not.isRead || false,
      //           createdAt: new Date(not.createdAt),
      //         }))
      //         .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
      //       resolve(notifications);
      //     },
      //     (error) => {
      //       console.error('[NotificationsService] Realtime DB error:', error);
      //       reject(error);
      //     },
      //   );
      // });
    },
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
