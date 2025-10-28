import { computed, inject, Injectable, resource, ResourceStreamItem, signal } from '@angular/core';
import { executeMutation } from '@angular/fire/data-connect';
import { Database, ref as dbRef, onValue, update } from '@angular/fire/database';
import { markAllNotificationsAsReadRef, markNotificationAsReadRef } from '@dataconnect/generated';
import { inject, Injectable, resource, signal } from '@angular/core';
import { collection, collectionSnapshots, Firestore, limit, orderBy, query, where, writeBatch } from '@angular/fire/firestore';
import { toObservable } from '@angular/core/rxjs-interop';
import { switchMap } from 'rxjs';
import { AUTH_SERVICE } from '../../core';
import { NotificationEntity } from '../entities/notification.entity';
import { NotificationsService } from './notifications.service.contract';

@Injectable()
export class NotificationsServiceImpl implements NotificationsService {
  readonly #auth = inject(AUTH_SERVICE);
  readonly #database = inject(Database);
  readonly #uid = computed(() => this.#auth.userResource.value()?.uid ?? null);

  // Real-time notifications using resource with stream
  public readonly notificationsResource = resource<NotificationEntity[], string | null>({
    params: () => this.#uid(),
    stream: async ({ params: uid }) => {
      // Create a writable signal for the stream that emits ResourceStreamItem
      const streamSignal = signal<ResourceStreamItem<NotificationEntity[]>>({ value: [] });

      if (!uid) {
        return streamSignal;
      }

      // Listen to Realtime Database changes
      const notificationsRef = dbRef(this.#database, `notifications/${uid}`);
      onValue(
        notificationsRef,
        (snapshot) => {
          const data = snapshot.val();
          if (!data) {
            streamSignal.set({ value: [] });
            return;
          }

          // Convert object to array and sort by createdAt descending
          const notifications: NotificationEntity[] = Object.entries(data)
            .map(([id, not]: [string, any]) => ({
              uid: id,
              type: not.type,
              message: not.message,
              petId: not.petId || null,
              isRead: not.isRead || false,
              createdAt: new Date(not.createdAt),
            }))
            .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());

          streamSignal.set({ value: notifications });
        },
        (error) => {
          console.error('[NotificationsService] Realtime DB error:', error);
          streamSignal.set({ error: error as Error });
        },
      );

      // Return the signal - Angular's resource will handle cleanup
      return streamSignal;
    },
    defaultValue: [],
  });

  public readonly notifications = computed(() => this.notificationsResource.value() ?? []);
  public readonly latest5 = computed(() => this.notifications().slice(0, 5));
  public readonly unreadCount = computed(
    () => this.notifications().filter((n) => !n.isRead).length,
  );

  async markAsRead(ids: string[]): Promise<void> {
    const uid = this.#uid();
    if (!uid) return;
    try {
      // Update in DataConnect (persistent storage)
      for (const id of ids) {
        await executeMutation(markNotificationAsReadRef({ notificationId: id }));
      }

      // Update in Realtime Database (real-time sync)
      const updates: Record<string, any> = {};
      for (const id of ids) {
        updates[`notifications/${uid}/${id}/isRead`] = true;
      }
      await update(dbRef(this.#database), updates);
    } catch (err) {
      console.error('[NotificationsService] Failed to mark notifications as read', {
        ids,
        error: err,
      });
    }
  }

  async markAllAsRead(): Promise<void> {
    const uid = this.#uid();
    if (!uid) return;
    try {
      // Update in DataConnect
      await executeMutation(markAllNotificationsAsReadRef({ recipientId: uid }));

      // Update all in Realtime Database
      const notifications = this.notifications();
      const updates: Record<string, any> = {};
      for (const notif of notifications) {
        if (!notif.isRead) {
          updates[`notifications/${uid}/${notif.uid}/isRead`] = true;
        }
      }
      if (Object.keys(updates).length > 0) {
        await update(dbRef(this.#database), updates);
      }
    } catch (err) {
      console.error('[NotificationsService] Failed to mark all notifications as read', {
        error: err,
      });
    }
  }

  reload() {
    this.notificationsResource.reload();
  }
}
