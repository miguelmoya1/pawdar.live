import { Component, input } from '@angular/core';
import { PetDto } from '@pawdar/shared';

@Component({
  selector: 'pawdar-pet-card',
  imports: [],
  templateUrl: './pet-card.html',
  styleUrl: './pet-card.css',
})
export class PetCard {
  public readonly pet = input<PetDto>();
}
