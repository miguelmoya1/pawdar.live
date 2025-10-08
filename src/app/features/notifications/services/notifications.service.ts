import { computed, inject, Injectable } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import {
  collection,
  collectionData,
  doc,
  Firestore,
  orderBy,
  query,
  writeBatch,
} from '@angular/fire/firestore';
import { map, of } from 'rxjs';
import { AUTH_SERVICE } from '../../auth';
import { NotificationEntity } from '../entities/notification.entity';
import { NotificationsService } from './notifications.service.contract';

@Injectable()
export class NotificationsServiceImpl implements NotificationsService {
  readonly #firestore = inject(Firestore, { optional: true });
  readonly #auth = inject(AUTH_SERVICE);
  readonly #uid = computed(() => this.#auth.userResource.value()?.uid ?? null);

  readonly #resource = rxResource({
    params: () => ({
      uid: this.#uid(),
    }),
    stream: ({ params: { uid } }) => {
      if (!uid || !this.#firestore) return of([]);
      const col = collection(this.#firestore, `users/${uid}/notifications`);
      const q = query(col, orderBy('createdAt', 'desc'));
      return collectionData(q, { idField: 'uid' }).pipe(
        map((docs) => (docs as NotificationEntity[]).map((d) => NotificationEntity.from(d))),
      );
    },
    defaultValue: [],
  });

  public readonly notificationsResource = this.#resource.asReadonly();
  public readonly notifications = computed(() => this.#resource.value());
  public readonly latest5 = computed(() => this.notifications().slice(0, 5));
  public readonly unreadCount = computed(
    () => this.notifications().filter((n) => !n.isRead).length,
  );

  async markAsRead(ids: string[]): Promise<void> {
    if (!this.#firestore) return;
    const uid = this.#uid();
    if (!uid) return;
    const batch = writeBatch(this.#firestore);
    for (const id of ids) {
      const ref = doc(this.#firestore, `users/${uid}/notifications/${id}`);
      batch.update(ref, { isRead: true });
    }
    try {
      await batch.commit();
    } catch (err) {
      // Non-fatal: log and force a reload to sync with server state
      console.error('[NotificationsService] Failed to mark notifications as read', {
        ids,
        error: err,
      });
    } finally {
      // Always reload to reflect server-authoritative state
      this.#resource.reload();
    }
  }

  async markAllAsRead(): Promise<void> {
    const ids = this.notifications()
      .filter((n) => !n.isRead)
      .map((n) => n.uid);
    if (ids.length === 0) return;
    await this.markAsRead(ids);
  }
  reload() {
    this.#resource.reload();
  }
}
