import { computed, inject, Injectable, resource } from '@angular/core';
import { executeMutation, executeQuery } from '@angular/fire/data-connect';
import {
  getMyNotificationsRef,
  markAllNotificationsAsReadRef,
  markNotificationAsReadRef,
} from '@dataconnect/generated';
import { AUTH_SERVICE } from '../../auth';
import { NotificationEntity } from '../entities/notification.entity';
import { mapNotificationToEntity } from '../mappers/notification.mapper';
import { NotificationsService } from './notifications.service.contract';

@Injectable()
export class NotificationsServiceImpl implements NotificationsService {
  readonly #auth = inject(AUTH_SERVICE);
  readonly #uid = computed(() => this.#auth.userResource.value()?.uid ?? null);

  readonly #resource = resource<NotificationEntity[], { uid: string | null }>({
    params: () => ({
      uid: this.#uid(),
    }),
    loader: async ({ params: { uid } }) => {
      if (!uid) return [];
      const { data } = await executeQuery(getMyNotificationsRef({ recipientId: uid }));
      return data.notifications.map((doc) => mapNotificationToEntity(doc, doc.id));
    },
    defaultValue: [],
  });

  public readonly notificationsResource = this.#resource.asReadonly();
  public readonly notifications = computed(() => this.#resource.value() ?? []);
  public readonly latest5 = computed(() => this.notifications().slice(0, 5));
  public readonly unreadCount = computed(
    () => this.notifications().filter((n) => !n.isRead).length,
  );

  async markAsRead(ids: string[]): Promise<void> {
    const uid = this.#uid();
    if (!uid) return;
    try {
      for (const id of ids) {
        await executeMutation(markNotificationAsReadRef({ notificationId: id }));
      }
    } catch (err) {
      console.error('[NotificationsService] Failed to mark notifications as read', {
        ids,
        error: err,
      });
    } finally {
      this.#resource.reload();
    }
  }

  async markAllAsRead(): Promise<void> {
    const uid = this.#uid();
    if (!uid) return;
    try {
      await executeMutation(markAllNotificationsAsReadRef({ recipientId: uid }));
    } catch (err) {
      console.error('[NotificationsService] Failed to mark all notifications as read', {
        error: err,
      });
    } finally {
      this.#resource.reload();
    }
  }

  reload() {
    this.#resource.reload();
  }
}
