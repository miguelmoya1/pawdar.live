import { Component, inject } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { Router } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { AUTH_SERVICE } from '../../../../features/auth';

@Component({
  selector: 'app-settings-logout-card',
  imports: [MatButton, TranslatePipe],
  template: `
    <section class="p-4 rounded-lg border border-outline">
      <h3 class="text-base font-semibold text-on-surface mb-1">
        {{ 'SETTINGS.LOGOUT' | translate }}
      </h3>
      <p class="text-sm text-muted mb-3">
        {{ 'SETTINGS.LOGOUT_DESCRIPTION' | translate }}
      </p>
      <button mat-stroked-button type="button" class="btn-danger-stroked" (click)="logout()">
        {{ 'SETTINGS.LOGOUT' | translate }}
      </button>
    </section>
  `,
})
export class SettingsLogoutCardComponent {
  readonly #auth = inject(AUTH_SERVICE);
  readonly #router = inject(Router);
  async logout() {
    await this.#auth.logout();
    await this.#router.navigate(['/pets']);
  }
}
