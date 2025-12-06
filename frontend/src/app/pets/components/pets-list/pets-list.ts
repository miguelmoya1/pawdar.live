import { ResultState, StatusVariant } from '@/shared';
import { Component, input, output } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { PetDto } from '@pawdar/shared';
import { PetCard } from '../pet-card/pet-card';

@Component({
  selector: 'pawdar-pets-list',
  imports: [ResultState, PetCard, TranslatePipe],
  host: {
    class: 'flex flex-col gap-4',
  },
  template: `
    @for (pet of pets(); track pet.id) {
      <pawdar-pet-card
        [pet]="pet"
        [showReportButton]="showReportButton()"
        [showSightingButton]="showSightingButton()"
        (cardClick)="handleCardClick(pet)"
        (sightingClick)="handleSightingClick(pet)"
        (reportClick)="handleReportClick(pet)"
      />
    } @empty {
      <pawdar-result-state
        [variant]="emptyVariant()"
        [label]="emptyLabel() | translate"
        [subtitle]="emptySubtitle() | translate"
      />
    }
  `,
})
export class PetsList {
  public readonly pets = input.required<PetDto[]>();
  public readonly emptyLabel = input<string>('EMPTY_PETS.LABEL');
  public readonly emptySubtitle = input<string>('EMPTY_PETS.SUBTITLE');
  public readonly emptyVariant = input<StatusVariant>('primary');
  public readonly showReportButton = input(true);
  public readonly showSightingButton = input(true);

  public readonly petClick = output<PetDto>();
  public readonly sightingClick = output<PetDto>();
  public readonly reportClick = output<PetDto>();

  public handleCardClick(pet: PetDto) {
    this.petClick.emit(pet);
  }

  public handleSightingClick(pet: PetDto) {
    this.sightingClick.emit(pet);
  }

  public handleReportClick(pet: PetDto) {
    this.reportClick.emit(pet);
  }
}
