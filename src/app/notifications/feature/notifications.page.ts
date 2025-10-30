import { TOOLBAR_SERVICE } from '@/shared/utils';
import { ChangeDetectionStrategy, Component, effect, inject } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { TranslatePipe } from '@ngx-translate/core';
import { NOTIFICATION_SERVICE } from '../data-access/notifications.service.contract';
import { NotificationsListComponent } from '../ui/notifications-list/notifications-list';
import { PushPermissionsComponent } from '../ui/push-permissions/push-permissions';

@Component({
  selector: 'app-notifications-page',
  imports: [
    TranslatePipe,
    MatButton,
    MatIcon,
    NotificationsListComponent,
    PushPermissionsComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="container mx-auto pt-4 px-4 md:px-0">
      <app-push-permissions />
      <div class="flex md:items-center justify-between gap-2 my-4">
        <h1 class="text-lg md:text-xl">{{ 'NOTIFICATIONS.TAB' | translate }}</h1>
        <div class="flex gap-2">
          <button
            mat-stroked-button
            color="primary"
            (click)="markAll()"
            [disabled]="unreadCount() === 0"
          >
            <mat-icon>done_all</mat-icon>
            <span class="ml-1">{{ 'COMMON.MARK_ALL_READ' | translate }}</span>
          </button>
        </div>
      </div>
      <app-notifications />
    </div>
  `,
})
export class NotificationsPage {
  readonly #toolbar = inject(TOOLBAR_SERVICE);
  readonly #svc = inject(NOTIFICATION_SERVICE);
  protected readonly unreadCount = this.#svc.unreadCount;

  constructor() {
    effect((onCleanup) => {
      this.#toolbar.title.set('NOTIFICATIONS.TAB');
      this.#toolbar.showBackButton.set(true);
      onCleanup(() => this.#toolbar.reset());
    });
  }

  async markAll() {
    await this.#svc.markAllAsRead();
  }
}
