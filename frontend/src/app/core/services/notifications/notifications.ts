import { HttpClient } from '@angular/common/http';
import {
  computed,
  effect,
  inject,
  Injectable,
  InjectionToken,
  Signal,
  signal,
} from '@angular/core';
import { NotificationDto } from '@pawdar/shared';
import { firstValueFrom } from 'rxjs';
import { io, Socket } from 'socket.io-client';
import { environment } from '../../../../environments/environment';
import { CURRENT_USER } from '../curret-user/current-user';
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
  readonly #snackbar = inject(SNACKBAR_SERVICE);

  readonly #notifications = signal<NotificationDto[]>([]);
  public readonly notifications = this.#notifications.asReadonly();
  public readonly unreadCount = computed(
    () => this.#notifications().filter((n) => !n.isRead).length,
  );

  private socket: Socket | undefined;

  constructor() {
    effect(() => {
      const user = this.#currentUser.current.value();
      if (user) {
        this.fetchNotifications();
        this.connectSocket(user.id);
      } else {
        this.disconnectSocket();
        this.#notifications.set([]);
      }
    });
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
    this.#http.get<NotificationDto[]>(`${environment.apiUrl}/notifications`).subscribe({
      next: (res) => this.#notifications.set(res),
      error: (err) => console.error('Failed to fetch notifications', err),
    });
  }

  async markAsRead(id: string) {
    await firstValueFrom(this.#http.patch(`${environment.apiUrl}/notifications/${id}/read`, {}));
    this.#notifications.update((prev) =>
      prev.map((n) => (n.id === id ? { ...n, isRead: true } : n)),
    );
  }

  async markAllAsRead() {
    await firstValueFrom(this.#http.patch(`${environment.apiUrl}/notifications/read-all`, {}));
    this.#notifications.update((prev) => prev.map((n) => ({ ...n, isRead: true })));
  }
}

export const NOTIFICATIONS = new InjectionToken<Notifications>('NOTIFICATIONS', {
  providedIn: 'root',
  factory: () => new NotificationsImpl(),
});
