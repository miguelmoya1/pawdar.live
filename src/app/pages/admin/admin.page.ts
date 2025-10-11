import { ChangeDetectionStrategy, Component, effect, inject } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { TranslatePipe } from '@ngx-translate/core';
import { TOOLBAR_SERVICE } from '../../services';
import { AdminModerationList } from './components/admin-moderation-list';
import { AdminReportsList } from './components/admin-reports-list';

@Component({
  selector: 'app-admin-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatIcon, TranslatePipe, AdminReportsList, AdminModerationList],
  template: `
    <section class="p-4 md:p-6 space-y-6">
      <header class="mb-4 flex items-center justify-between">
        <div>
          <p class="text-sm text-muted">
            {{ 'ADMIN.SUBTITLE' | translate }}
          </p>
        </div>
        <mat-icon class="text-muted">admin_panel_settings</mat-icon>
      </header>

      <app-admin-reports-list />

      <app-admin-moderation-list />
    </section>
  `,
})
export class AdminPage {
  readonly #toolbar = inject(TOOLBAR_SERVICE);

  constructor() {
    effect((cleanup) => {
      this.#toolbar.title.set('ADMIN.TITLE');
      this.#toolbar.showBackButton.set(true);
      this.#toolbar.showProfileIcon.set(true);
      this.#toolbar.showNotificationsIcon.set(true);

      cleanup(() => {
        this.#toolbar.reset();
      });
    });
  }
}
