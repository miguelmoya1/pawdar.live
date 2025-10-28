import { InjectionToken, Resource, Signal } from '@angular/core';
import { NotificationEntity } from '../entities/notification.entity';
import { NotificationsServiceImpl } from './notifications.service';

export interface NotificationsService {
  readonly notificationsResource: Resource<NotificationEntity[]>;
  readonly notifications: Signal<NotificationEntity[]>; // derived from resource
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
