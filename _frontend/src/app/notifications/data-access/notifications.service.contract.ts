import { NotificationEntity } from '@/shared';
import { InjectionToken, ResourceRef, Signal } from '@angular/core';
import { NotificationsServiceImpl } from './notifications.service';

export interface NotificationsService {
  readonly notificationsResource: ResourceRef<NotificationEntity[] | undefined>;
  readonly notifications: Signal<NotificationEntity[]>;
  readonly latest5: Signal<NotificationEntity[]>;
  readonly unreadCount: Signal<number>;

  markAsRead(ids: string[]): Promise<void>;
  markAllAsRead(): Promise<void>;
  reload(): void;
}

export const NOTIFICATION_SERVICE = new InjectionToken<NotificationsService>(
  'NOTIFICATION_SERVICE',
  {
    providedIn: 'root',
    factory: () => new NotificationsServiceImpl(),
  },
);
