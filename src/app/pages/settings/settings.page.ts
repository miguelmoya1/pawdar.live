import { ChangeDetectionStrategy, Component, effect, inject } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { TOOLBAR_SERVICE } from '../../services';
import { AccountSettingsComponent } from './components/account-settings/account-settings';
import { SettingsLogoutCardComponent } from './components/logout-card/logout-card';

@Component({
  selector: 'app-settings-page',
  imports: [TranslatePipe, AccountSettingsComponent, SettingsLogoutCardComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <h1 class="sr-only">{{ 'SETTINGS.TITLE' | translate }}</h1>
    <div class="flex flex-col gap-6 mt-2">
      <app-account-settings />
      <app-settings-logout-card />
    </div>
  `,
  host: { class: 'block md:container md:mx-auto p-4 pt-6' },
})
export class SettingsPage {
  readonly #toolbar = inject(TOOLBAR_SERVICE);
  constructor() {
    effect((cleanup) => {
      this.#toolbar.title.set('SETTINGS.TITLE');
      this.#toolbar.showBackButton.set(true);
      this.#toolbar.showAdminButton.set(true);
      cleanup(() => this.#toolbar.reset());
    });
  }
}
