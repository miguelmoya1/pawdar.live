import { PETS, PetCard } from '@/pets';
import { ResultState } from '@/shared';
import { Component, inject } from '@angular/core';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'pawdar-pets',
  imports: [ResultState, PetCard],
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
  `,
})
class Pets {
  readonly #title = inject(Title);

  constructor() {
    // TODO: Translate
    this.#title.setTitle('PAWDAR - All Pets');
  }

  readonly #pets = inject(PETS);

  protected readonly petsResource = this.#pets.pets;
}

export default Pets;
