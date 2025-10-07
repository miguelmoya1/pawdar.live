import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { TranslatePipe } from '@ngx-translate/core';
import { MESSAGING_SERVICE } from '../../../../services/impl/messaging.service.contract';

@Component({
  selector: 'app-push-permissions',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatButton, MatIcon, TranslatePipe],
  template: `
    <section class="mt-6 p-4 rounded-lg border border-outline" data-cy="push-permissions">
      <header class="flex items-center gap-2 mb-2">
        <mat-icon aria-hidden="true">notifications</mat-icon>
        <h2 class="font-medium text-base md:text-lg">
          {{ 'NOTIFICATION_CENTER.TITLE' | translate }}
        </h2>
      </header>

      @let s = state();

      @if (s.error) {
        <p class="text-sm text-[var(--mat-sys-error)] mb-3" data-cy="push-error">
          {{ s.error }}
        </p>
      }

      @if (s.permission === 'denied') {
        <p class="text-sm text-muted mb-3">
          {{ 'NOTIFICATION_CENTER.BLOCKED' | translate }}<br />
          {{ 'NOTIFICATION_CENTER.BLOCKED_HELP' | translate }}
        </p>
      } @else if (s.permission === 'default') {
        <p class="text-sm text-muted mb-3">
          {{ 'NOTIFICATION_CENTER.PROMPT' | translate }}
        </p>
        <button mat-raised-button color="primary" (click)="enable()" [disabled]="loading()">
          <mat-icon>notifications_active</mat-icon>
          <span class="ml-1">{{ 'NOTIFICATION_CENTER.ENABLE' | translate }}</span>
        </button>
      } @else {
        <!-- granted -->
        <p class="text-sm text-muted mb-3" [class.text-success]="s.isEnabled">
          @if (s.isEnabled) {
            {{ 'NOTIFICATION_CENTER.ENABLED' | translate }}
          } @else {
            {{ 'NOTIFICATION_CENTER.GRANTED_NOT_ENABLED' | translate }}
          }
        </p>
        <div class="flex gap-3 items-center flex-wrap">
          @if (!s.isEnabled) {
            <button mat-raised-button color="primary" (click)="register()" [disabled]="loading()">
              <mat-icon>link</mat-icon>
              <span class="ml-1">{{ 'NOTIFICATION_CENTER.ENABLE' | translate }}</span>
            </button>
          } @else {
            <button mat-stroked-button color="warn" (click)="disable()" [disabled]="loading()">
              <mat-icon>notifications_off</mat-icon>
              <span class="ml-1">{{ 'NOTIFICATION_CENTER.DISABLE' | translate }}</span>
            </button>
          }
        </div>
      }
    </section>
  `,
})
export class PushPermissionsComponent {
  readonly #svc = inject(MESSAGING_SERVICE);
  protected readonly state = this.#svc.state;
  protected readonly loading = signal(false);

  async enable() {
    this.loading.set(true);
    await this.#svc.requestPermissionAndRegister();
    this.loading.set(false);
  }

  async register() {
    this.loading.set(true);
    await this.#svc.registerToken();
    this.loading.set(false);
  }

  async disable() {
    this.loading.set(true);
    await this.#svc.disable();
    this.loading.set(false);
  }
}
