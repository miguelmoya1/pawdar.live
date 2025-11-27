import { AUTH, CURRENT_USER } from '@/core/services';
import { Component, computed, inject } from '@angular/core';
import { MatIcon } from '@angular/material/icon';

@Component({
  selector: 'pawdar-profile-view',
  imports: [MatIcon],
  host: {
    class:
      'flex flex-col items-center rounded-2xl border border-outline-variant bg-surface shadow p-6',
  },
  template: `
    @if (userResource.hasValue()) {
      @let user = userResource.value();

      <div class="relative mx-auto w-28 h-28 mb-6 group">
        <div
          class="absolute -inset-1 bg-linear-to-r from-primary to-tertiary rounded-full blur opacity-25 group-hover:opacity-50 transition duration-500"
        ></div>

        @if (photoUrl()) {
          <img
            [src]="photoUrl()"
            [alt]="user.name"
            class="relative w-full h-full object-cover rounded-full border border-outline-variant shadow-sm"
          />
        } @else {
          <div
            class="relative w-full h-full flex items-center justify-center rounded-full border border-outline-variant shadow-sm bg-surface-container-highest"
          >
            <mat-icon class="w-14! h-14! text-[56px]! text-on-surface-variant">person</mat-icon>
          </div>
        }
      </div>

      <h2 class="text-xl font-bold text-on-surface mb-1 text-center">
        {{ user.name }}
      </h2>

      <p class="text-sm text-on-surface-variant text-center">
        {{ user.email }}
      </p>
    }
  `,
})
export class ProfileView {
  readonly #currentUser = inject(CURRENT_USER);
  readonly #auth = inject(AUTH);

  readonly authUser = this.#auth.user;
  readonly userResource = this.#currentUser.current;

  protected readonly photoUrl = computed(() => this.authUser()?.photoURL || '');

  async logout() {
    await this.#auth.logout();
    window.location.reload();
  }
}
