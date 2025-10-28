import { InjectionToken } from '@angular/core';
import { NotificationServiceImpl } from './notification.service';

export interface NotificationService {
  success: (key: string, params?: Record<string, unknown>) => void;
  error: (key: string, params?: Record<string, unknown>) => void;
  info: (key: string, params?: Record<string, unknown>) => void;
}

export const NOTIFICATION_SERVICE = new InjectionToken<NotificationService>(
  'NOTIFICATION_SERVICE',
  {
    providedIn: 'root',
    factory: () => new NotificationServiceImpl(),
  },
);
