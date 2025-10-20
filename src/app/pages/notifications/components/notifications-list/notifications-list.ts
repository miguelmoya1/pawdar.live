import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { Router } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { CooldownButton, Loading } from '../../../../components';
import { NOTIFICATIONS_SERVICE } from '../../../../features/notifications';

@Component({
  selector: 'app-notifications',
  imports: [DatePipe, Loading, MatButton, MatIcon, TranslatePipe, CooldownButton],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="mt-4" data-cy="notifications">
      <div class="flex items-center justify-end m-2 sm:mx-1">
        <app-cooldown-button
          [idleLabelKey]="'ADMIN.REPORTS.REFRESH'"
          [cooldownLabelKey]="'COMMON.REFRESH_IN'"
          [seconds]="5"
          icon="refresh"
          (action)="reload()"
        />
      </div>
      @if (notifications.isLoading()) {
        <app-loading variant="bar" />
      }

      @if (notifications.hasValue() && notifications.value().length > 0) {
        <ul class="flex flex-col gap-3" data-cy="notifications-list">
          @for (n of notifications.value(); track n.uid) {
            <li
              class="rounded-lg p-3 md:p-4 border border-outline"
              data-cy="notification-item"
              [attr.data-type]="n.type"
              [attr.data-pet-id]="n.petId ?? null"
            >
              <div
                class="flex items-start gap-3"
                [class.cursor-pointer]="n.petId && n.type !== 'pet_removed'"
                (click)="onNotificationClick(n)"
              >
                @switch (n.type) {
                  @case ('pet_removed') {
                    <mat-icon class="mt-0.5 text-[var(--mat-sys-error)]" aria-hidden="true">
                      block
                    </mat-icon>
                  }
                  @default {
                    <mat-icon class="mt-0.5 text-muted" aria-hidden="true">notifications</mat-icon>
                  }
                }
                <div class="min-w-0 flex-1">
                  <div class="flex items-center gap-2 mb-1">
                    @switch (n.type) {
                      @case ('pet_removed') {
                        <span
                          class="inline-flex items-center rounded-full bg-[var(--mat-sys-error-container)] text-[var(--mat-sys-on-error-container)] border border-[var(--mat-sys-error)] px-2 py-0.5 text-[11px] md:text-xs font-medium"
                        >
                          {{ 'NOTIFICATIONS.TYPE.PET_REMOVED' | translate }}
                        </span>
                      }
                      @default {
                        <span
                          class="inline-flex items-center rounded-full px-2 py-0.5 text-[11px] md:text-xs font-medium border border-outline bg-surface-1 text-on-surface"
                        >
                          {{ 'NOTIFICATIONS.TAB' | translate }}
                        </span>
                      }
                    }
                  </div>
                  <p class="text-sm md:text-base leading-snug text-on-surface">
                    {{ n.message }}
                  </p>
                  <p class="text-muted text-xs md:text-[13px] mt-1">
                    {{ n.createdAt | date: 'short' }}
                  </p>
                  @if (n.type === 'pet_removed') {
                    <div class="mt-2">
                      <button
                        mat-stroked-button
                        color="warn"
                        (click)="openGuidelines($event)"
                        data-cy="guidelines-btn"
                      >
                        <mat-icon>info</mat-icon>
                        <span class="ml-1">{{ 'NOTIFICATIONS.VIEW_GUIDELINES' | translate }}</span>
                      </button>
                    </div>
                  }
                </div>
              </div>
            </li>
          }
        </ul>
      } @else if (notifications.hasValue()) {
        <div class="text-center text-muted py-10" data-cy="notifications-empty">
          {{ 'NOTIFICATIONS.EMPTY' | translate }}
        </div>
      }
    </section>
  `,
})
export class NotificationsListComponent {
  readonly #svc = inject(NOTIFICATIONS_SERVICE);
  readonly #router = inject(Router);
  protected readonly notifications = this.#svc.notificationsResource;

  // Minimal shape used within this component for stronger typing of handler logic
  private static readonly _petRemovedType = 'pet_removed' as const;
  protected onNotificationClick(n: { uid: string; petId?: string | null; type: string }) {
    if (n.petId && n.type !== NotificationsListComponent._petRemovedType) {
      this.open(n.petId);
    }
    // Always mark as read when user interacts with the notification item
    void this.markRead(n.uid);
  }

  protected open(id: string) {
    this.#router.navigate(['/pets', id]);
  }

  protected reload() {
    this.#svc.reload();
  }

  protected openGuidelines(ev: Event) {
    ev.stopPropagation();
    this.#router.navigate(['/guidelines']);
  }

  protected async markRead(id: string) {
    await this.#svc.markAsRead([id]);
  }
}
