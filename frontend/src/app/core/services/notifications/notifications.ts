import { API_ERROR_HANDLER, apiEndpoints } from '@/api';
import { CURRENT_USER, UPDATE_USER } from '@/users';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import {
  computed,
  effect,
  inject,
  Injectable,
  InjectionToken,
  Signal,
  signal,
} from '@angular/core';
import { getToken, Messaging, onMessage } from '@angular/fire/messaging';
import { NotificationDto, UserDto } from '@pawdar/shared';
import { firstValueFrom } from 'rxjs';
import { io, Socket } from 'socket.io-client';
import { environment } from '../../../../environments/environment';
import { SNACKBAR_SERVICE } from '../snackbar/snackbar';

export interface Notifications {
  readonly notifications: Signal<NotificationDto[]>;
  readonly unreadCount: Signal<number>;
  markAsRead(id: string): Promise<void>;
  markAllAsRead(): Promise<void>;
}

@Injectable()
export class NotificationsImpl implements Notifications {
  readonly #http = inject(HttpClient);
  readonly #currentUser = inject(CURRENT_USER);
  readonly #updateUser = inject(UPDATE_USER);
  readonly #snackbar = inject(SNACKBAR_SERVICE);
  readonly #messaging = inject(Messaging, { optional: true });
  readonly #errorHandler = inject(API_ERROR_HANDLER);

  readonly #notifications = signal<NotificationDto[]>([]);
  public readonly notifications = this.#notifications.asReadonly();
  public readonly unreadCount = computed(
    () => this.#notifications().filter((n) => !n.isRead).length,
  );

  private socket: Socket | undefined;

  constructor() {
    effect(() => {
      if (!this.#currentUser.current.hasValue()) {
        return;
      }

      const user = this.#currentUser.current.value();
      if (user) {
        this.fetchNotifications();
        this.connectSocket(user.id);
        this.requestPermissionAndSaveToken(user);
      } else {
        this.disconnectSocket();
        this.#notifications.set([]);
      }
    });

    // Listen for foreground messages
    this.listenForMessages();
  }

  private async requestPermissionAndSaveToken(user: UserDto) {
    try {
      const permission = await Notification.requestPermission();

      if (permission === 'granted' && this.#messaging) {
        const token = await getToken(this.#messaging);

        if (token) {
          // Save token if not exists
          if (!user.fcmTokens?.includes(token)) {
            // Append token
            const tokens = [...(user.fcmTokens || []), token];
            await this.#updateUser.update(user.id, { fcmTokens: tokens });
          }
        }
      }
    } catch (error) {
      console.error('Error getting permission or token', error);
    }
  }

  private listenForMessages() {
    if (!this.#messaging) {
      return;
    }

    try {
      onMessage(this.#messaging, (payload) => {
        // Flatten payload or map to NotificationDto if possible
        // For now just show snackbar and update list if logic allows
        // But usually push notification is for when app is background/closed.
        // Foreground messages:
        const data = payload.notification;
        if (data) {
          this.#snackbar.info(data.body || 'New Notification');
          // Optionally fetch notifications again
          this.fetchNotifications();
        }
      });
    } catch (e) {
      console.error('Error listening for messages', e);
    }
  }

  private connectSocket(userId: string) {
    if (this.socket?.connected) return;

    this.socket = io(environment.apiUrl);

    this.socket.on('connect', () => {
      this.socket?.emit('join', userId);
    });

    this.socket.on('notification', (notification: NotificationDto) => {
      this.#notifications.update((prev) => [notification, ...prev]);
      this.#snackbar.info(notification.message);
    });
  }

  private disconnectSocket() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = undefined;
    }
  }

  private fetchNotifications() {
    this.#http.get<NotificationDto[]>(apiEndpoints.notifications.list).subscribe({
      next: (res) => this.#notifications.set(res),
      error: (err) => console.error('Failed to fetch notifications', err),
    });
  }

  async markAsRead(id: string) {
    try {
      await firstValueFrom(this.#http.patch(apiEndpoints.notifications.markRead(id), {}));
      this.#notifications.update((prev) =>
        prev.map((n) => (n.id === id ? { ...n, isRead: true } : n)),
      );
    } catch (error) {
      this.#errorHandler.handle(error as HttpErrorResponse);
      throw error;
    }
  }

  async markAllAsRead() {
    try {
      await firstValueFrom(this.#http.patch(apiEndpoints.notifications.markAllRead, {}));
      this.#notifications.update((prev) => prev.map((n) => ({ ...n, isRead: true })));
    } catch (error) {
      this.#errorHandler.handle(error as HttpErrorResponse);
      throw error;
    }
  }
}

export const NOTIFICATIONS = new InjectionToken<Notifications>('NOTIFICATIONS', {
  providedIn: 'root',
  factory: () => new NotificationsImpl(),
});
