import { Component, input } from '@angular/core';
import { PetDto } from '@pawdar/shared';

@Component({
  selector: 'pawdar-pet-card',
  imports: [],
  template: `
    <div>
      <h2>{{ pet().name }}</h2>
      <p>{{ pet().description }}</p>
    </div>
  `,
})
export class PetCard {
  public readonly pet = input.required<PetDto>();
}
