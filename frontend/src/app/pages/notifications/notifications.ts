import { APP_ROUTES } from '@/core/constants';
import { NOTIFICATIONS, TOOLBAR_SERVICE } from '@/core/services';
import { DatePipe, NgClass } from '@angular/common';
import { Component, effect, inject } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import {
  MatList,
  MatListItem,
  MatListItemLine,
  MatListItemMeta,
  MatListItemTitle,
} from '@angular/material/list';
import { Router } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { NotificationDto } from '@pawdar/shared';

@Component({
  selector: 'pawdar-notifications',
  imports: [
    MatList,
    MatListItem,
    MatListItemTitle,
    MatListItemLine,
    MatListItemMeta,
    MatButton,
    MatIcon,
    DatePipe,
    TranslatePipe,
    NgClass,
  ],
  template: `
    <div class="container mx-auto p-4 max-w-2xl">
      <div class="flex justify-end items-center mb-4">
        @if (unreadCount() > 0) {
          <button mat-button color="primary" (click)="markAllRead()">
            {{ 'NOTIFICATIONS.MARK_ALL_READ' | translate }}
          </button>
        }
      </div>

      <mat-list>
        @for (notification of notifications(); track notification.id) {
          <mat-list-item
            class="cursor-pointer hover:bg-surface-variant rounded-lg transition-colors mb-2 border border-outline-variant"
            [ngClass]="{ 'bg-surface-variant': !notification.isRead }"
            (click)="handleNotificationClick(notification)"
          >
            <mat-icon matListItemIcon class="text-primary">
              {{ getIcon(notification.type) }}
            </mat-icon>
            <h3 matListItemTitle class="font-medium">
              {{ notification.message | translate }}
            </h3>
            <p matListItemLine class="text-sm text-on-surface-variant">
              {{ notification.createdAt | date: 'medium' }}
            </p>
            @if (!notification.isRead) {
              <div matListItemMeta>
                <span class="w-3 h-3 rounded-full bg-primary inline-block"></span>
              </div>
            }
          </mat-list-item>
        } @empty {
          <div class="text-center p-8 text-on-surface-variant">
            <mat-icon class="text-4xl w-12 h-12 mb-2">notifications_off</mat-icon>
            <p>{{ 'NOTIFICATIONS.EMPTY' | translate }}</p>
          </div>
        }
      </mat-list>
    </div>
  `,
})
export default class Notifications {
  readonly #toolbar = inject(TOOLBAR_SERVICE);
  readonly #notificationsService = inject(NOTIFICATIONS);
  readonly #router = inject(Router);

  protected readonly notifications = this.#notificationsService.notifications;
  protected readonly unreadCount = this.#notificationsService.unreadCount;

  constructor() {
    effect((onCleanup) => {
      this.#toolbar.title.set('NOTIFICATIONS.TITLE');
      this.#toolbar.showBackButton.set(true);
      this.#toolbar.showNotificationButton.set(false);
      this.#toolbar.backNavigation.set(APP_ROUTES.PETS.LIST());

      onCleanup(() => {
        this.#toolbar.reset();
      });
    });
  }

  protected getIcon(type: string): string {
    switch (type) {
      case 'SIGHTING':
        return 'visibility';
      case 'REPORT':
        return 'report';
      default:
        return 'notifications';
    }
  }

  protected async markAllRead() {
    await this.#notificationsService.markAllAsRead();
  }

  protected async handleNotificationClick(notification: NotificationDto) {
    if (!notification.isRead) {
      await this.#notificationsService.markAsRead(notification.id);
    }

    if (notification.petId) {
      this.#router.navigate(APP_ROUTES.PETS.DETAIL(notification.petId));
    }
  }
}
