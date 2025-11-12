import { Loading, OwnedPets } from '@/shared';
import { ChangeDetectionStrategy, Component, effect, inject, linkedSignal } from '@angular/core';

import { TOOLBAR_SERVICE } from '@/shared';
import { AUTH } from 'src/app/core/services';
import { OWNER_PET_SERVICE } from '../../pets';
import { CURRENT_USER } from '../services/current-user.contract';
import { UserProfile } from '../ui/user-profile/user-profile';

@Component({
  selector: 'app-missing-pets',
  imports: [UserProfile, OwnedPets, Loading],
  template: `
    <div data-testid="profile-container">
      @if (userResource.hasValue()) {
        <app-user-profile [user]="userResource.value()" />
      } @else {
        <app-loading variant="block" />
      }

      <hr
        class="mt-4"
        style="border-color: color-mix(in oklab, var(--mat-sys-outline) 20%, transparent)"
      />

      <div class="mx-4 md:mx-1">
        @if (ownedPetsResource.isLoading()) {
          <app-loading variant="bar" />
        }

        @if (ownedPetsResource.hasValue()) {
          <app-owned-pets class="mt-4" [pets]="ownedPetsResource.value()" [disabled]="disabled()" />
        }
      </div>
    </div>
  `,
  host: {
    class: 'block md:container md:mx-auto pt-4',
  },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Profile {
  readonly #toolbarService = inject(TOOLBAR_SERVICE);
  readonly #ownedPetsService = inject(OWNER_PET_SERVICE);
  readonly #authService = inject(AUTH);
  readonly #currentUserService = inject(CURRENT_USER);

  protected readonly disabled = linkedSignal(() => {
    return this.#ownedPetsService.petsResource.isLoading();
  });
  protected readonly ownedPetsResource = this.#ownedPetsService.petsResource;
  protected readonly userResource = this.#currentUserService.current;

  constructor() {
    effect((cleanup) => {
      this.#toolbarService.title.set('PROFILE.TITLE');
      this.#toolbarService.showBackButton.set(true);
      this.#toolbarService.showAdminButton.set(true);
      this.#toolbarService.showNotificationsIcon.set(true);
      this.#toolbarService.showSettingsIcon.set(true);

      cleanup(() => {
        this.#toolbarService.reset();
      });
    });
  }

  protected async handleLogout() {
    await this.#authService.logout();
  }
}
