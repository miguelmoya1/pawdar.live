import { APP_ROUTES } from '@/core/constants';
import { AUTH, TOOLBAR_SERVICE } from '@/core/services';
import { PETS, PetCard } from '@/pets';
import { ResultState } from '@/shared';
import { Component, effect, inject } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { Title } from '@angular/platform-browser';
import { Router } from '@angular/router';

@Component({
  selector: 'pawdar-pets',
  imports: [ResultState, PetCard, MatButton, MatIcon],
  template: `
    @if (petsResource.error()) {
      <pawdar-result-state
        variant="error"
        label="ERROR_VIEW.LABEL"
        subtitle="ERROR_VIEW.SUBTITLE"
      />
    }

    @if (petsResource.isLoading()) {}

    @if (petsResource.hasValue()) {
      @for (pet of petsResource.value(); track pet.id) {
        <pawdar-pet-card [pet]="pet" />
      } @empty {
        <pawdar-result-state
          variant="primary"
          label="EMPTY_PETS.LABEL"
          subtitle="EMPTY_PETS.SUBTITLE"
        />
      }
    }

    <button
      animate.enter="fade-in-up"
      matButton="outlined"
      class="fixed! bottom-8 right-8"
      (click)="handleAddPet()"
    >
      <mat-icon>add</mat-icon>
      Add Pet
    </button>
  `,
})
class Pets {
  readonly #title = inject(Title);
  readonly #router = inject(Router);
  readonly #toolbarService = inject(TOOLBAR_SERVICE);
  readonly #auth = inject(AUTH);
  constructor() {
    // TODO: Translate
    this.#title.setTitle('PAWDAR - All Pets');

    effect((cleanup) => {
      this.#toolbarService.title.set('PAWDAR - All Pets');
      this.#toolbarService.showProfileButton.set(true);

      cleanup(() => {
        this.#toolbarService.reset();
      });
    });
  }

  readonly #pets = inject(PETS);

  protected readonly petsResource = this.#pets.pets;

  protected async handleAddPet() {
    let isLoggedIn = this.#auth.isLoggedIn();

    if (!isLoggedIn) {
      isLoggedIn = await this.#auth.loginGoogle();
    }

    if (isLoggedIn) {
      this.#router.navigate(APP_ROUTES.PETS.NEW());
    }
  }
}

export default Pets;
