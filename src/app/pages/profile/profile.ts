import { ChangeDetectionStrategy, Component, effect, inject, linkedSignal } from '@angular/core';
import { Loading } from '../../components';
import { AUTH_SERVICE } from '../../features/auth';
import { OWNER_PET_SERVICE } from '../../features/pets';
import { TOOLBAR_SERVICE } from '../../services';
import { OwnedPets } from './components/owned-pets/owned-pets';
import { UserProfile } from './components/user-profile/user-profile';

@Component({
  selector: 'app-missing-pets',
  imports: [UserProfile, OwnedPets, Loading],
  template: `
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
  `,
  host: {
    class: 'block md:container md:mx-auto pt-4',
  },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Profile {
  readonly #toolbarService = inject(TOOLBAR_SERVICE);
  readonly #ownedPetsService = inject(OWNER_PET_SERVICE);
  readonly #authService = inject(AUTH_SERVICE);

  protected readonly disabled = linkedSignal(() => {
    return this.#ownedPetsService.petsResource.isLoading();
  });
  protected readonly ownedPetsResource = this.#ownedPetsService.petsResource;
  protected readonly userResource = this.#authService.userResource;

  constructor() {
    effect((cleanup) => {
      this.#toolbarService.title.set('PROFILE.TITLE');
      this.#toolbarService.showBackButton.set(true);
      this.#toolbarService.showAdminButton.set(true);
      this.#toolbarService.showNotificationsIcon.set(true);
      this.#toolbarService.showSettingsIcon.set(true);

      console.log({
        value: this.ownedPetsResource.hasValue() ? this.ownedPetsResource.value() : null,
        hasValue: this.ownedPetsResource.hasValue(),
        isLoading: this.ownedPetsResource.isLoading(),
        error: this.ownedPetsResource.error(),
      });

      cleanup(() => {
        this.#toolbarService.reset();
      });
    });
  }

  protected async handleLogout() {
    await this.#authService.logout();
  }
}
