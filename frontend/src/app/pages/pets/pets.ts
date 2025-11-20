import { PETS, PetCard } from '@/pets';
import { ResultState } from '@/shared';
import { Component, inject } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { APP_ROUTES } from '@/core/constants';

@Component({
  selector: 'pawdar-pets',
  imports: [ResultState, PetCard, MatButton, MatIcon, RouterLink],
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
      [routerLink]="routes.PETS.NEW()"
    >
      <mat-icon>add</mat-icon>
      Add Pet
    </button>
  `,
})
class Pets {
  readonly #title = inject(Title);
  protected readonly routes = APP_ROUTES;

  constructor() {
    // TODO: Translate
    this.#title.setTitle('PAWDAR - All Pets');
  }

  readonly #pets = inject(PETS);

  protected readonly petsResource = this.#pets.pets;
}

export default Pets;
