import { APP_ROUTES } from '@/core/constants';
import { TOOLBAR_SERVICE } from '@/core/services';
import { OWNED_PETS, PetCard } from '@/pets';
import { Loading, ResultState } from '@/shared';
import { CURRENT_USER, ProfileView } from '@/users';
import { Component, computed, effect, inject } from '@angular/core';
import { Router } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { PetDto } from '@pawdar/shared';

@Component({
  selector: 'pawdar-profile',
  imports: [ProfileView, PetCard, Loading, ResultState, TranslatePipe],
  template: `
    @if (userResource.isLoading() || ownedPetsResource.isLoading()) {
      <pawdar-loading />
    }

    @if (userResource.hasValue()) {
      @let user = userResource.value();
      <pawdar-profile-view [user]="user" [photoUrl]="photoUrl()" />
    }

    @if (ownedPetsResource.hasValue()) {
      <hr class="w-11/12 mx-auto my-4 border-neutral" />
      <div class="flex flex-col gap-4 w-full max-w-lg">
        @for (pet of ownedPetsResource.value(); track pet.id) {
          <pawdar-pet-card
            [pet]="pet"
            [showReportButton]="false"
            [showSightingButton]="false"
            (cardClick)="handlePetClick($event)"
          />
        } @empty {
          <pawdar-result-state
            [label]="'EMPTY_PETS.NO_PETS' | translate"
            [subtitle]="'EMPTY_PETS.NO_PETS_CREATE' | translate"
          />
        }
      </div>
    }
  `,
  host: {
    class: 'flex flex-col items-center gap-4',
  },
})
class Profile {
  readonly #currentUser = inject(CURRENT_USER);
  readonly #ownedPets = inject(OWNED_PETS);
  readonly #router = inject(Router);
  readonly #toolbar = inject(TOOLBAR_SERVICE);

  protected readonly userResource = this.#currentUser.current;
  protected readonly photoUrl = computed(() => this.userResource.value()?.image || '');

  protected readonly ownedPetsResource = this.#ownedPets.all;

  constructor() {
    effect((cleanup) => {
      this.#toolbar.title.set('Profile');
      this.#toolbar.showBackButton.set(true);
      this.#toolbar.backNavigation.set(['/pets']);
      this.#toolbar.showNotificationButton.set(true);
      this.#toolbar.showAdminButton.set(true);

      cleanup(() => {
        this.#toolbar.reset();
      });
    });
  }

  public handlePetClick(pet: PetDto) {
    this.#router.navigate(APP_ROUTES.PETS.DETAIL(pet.id));
  }
}

export default Profile;
