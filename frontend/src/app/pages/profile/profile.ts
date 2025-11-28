import { AUTH, CURRENT_USER } from '@/core/services';
import { OWNED_PETS, PetsList } from '@/pets';
import { Loading } from '@/shared';
import { ProfileView } from '@/users';
import { Component, computed, inject } from '@angular/core';

@Component({
  selector: 'pawdar-profile',
  imports: [ProfileView, PetsList, Loading],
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
      <pawdar-pets-list [pets]="ownedPetsResource.value()" />
    }
  `,
  host: {
    class: 'flex flex-col items-center gap-4',
  },
})
class Profile {
  readonly #currentUser = inject(CURRENT_USER);
  readonly #ownedPets = inject(OWNED_PETS);
  readonly #auth = inject(AUTH);

  protected readonly userResource = this.#currentUser.current;
  protected readonly photoUrl = computed(() => this.#auth.user()?.photoURL || '');

  protected readonly ownedPetsResource = this.#ownedPets.all;
}

export default Profile;
