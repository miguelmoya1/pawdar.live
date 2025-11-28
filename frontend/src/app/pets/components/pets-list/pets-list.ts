import { ResultState } from '@/shared';
import { Component, input } from '@angular/core';
import { PetDto } from '@pawdar/shared';
import { PetCard } from '../pet-card/pet-card';

@Component({
  selector: 'pawdar-pets-list',
  imports: [ResultState, PetCard],
  template: `
    @for (pet of pets(); track pet.id) {
      <pawdar-pet-card [pet]="pet" />
    } @empty {
      <pawdar-result-state
        variant="primary"
        label="EMPTY_PETS.LABEL"
        subtitle="EMPTY_PETS.SUBTITLE"
      />
    }
  `,
})
export class PetsList {
  public readonly pets = input.required<PetDto[]>();
}
