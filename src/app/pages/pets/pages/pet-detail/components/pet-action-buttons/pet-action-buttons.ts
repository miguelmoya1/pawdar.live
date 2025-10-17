import { Component, input, output } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { TranslatePipe } from '@ngx-translate/core';
import { TEST_IDS } from '../../../../../../constants/test-ids';
import { PetEntity } from '../../../../../../features/pets';

@Component({
  selector: 'app-pet-action-buttons',
  imports: [MatButton, MatIcon, TranslatePipe],
  template: `
    <div class="mt-4 mb-4 flex flex-col sm:flex-row gap-3 sm:items-center flex-wrap justify-center">
      @if (showFound()) {
        <button
          [attr.data-testid]="TEST_IDS.petDetail.reportSightingButton"
          mat-flat-button
          class="w-full sm:w-auto btn-success flex items-center gap-2 rounded-lg px-4 py-2"
          (click)="reportSighting.emit(pet().uid)"
        >
          <mat-icon>pets</mat-icon>
          <span>{{ 'PET_DETAIL.I_FOUND_PET' | translate: { name: pet().name } }}</span>
        </button>
      }
      @if (showManage()) {
        <button
          [attr.data-testid]="
            pet().status === 'MISSING'
              ? TEST_IDS.petDetail.markAsFoundButton
              : TEST_IDS.petDetail.markAsMissingButton
          "
          mat-stroked-button
          class="w-full sm:w-auto flex items-center gap-2"
          (click)="changeStatus.emit(pet())"
          [disabled]="statusUpdating()"
        >
          <mat-icon>sync</mat-icon>
          <span>{{ 'PET_DETAIL.CHANGE_STATUS' | translate }}</span>
        </button>

        <button
          [attr.data-testid]="TEST_IDS.petDetail.editButton"
          mat-stroked-button
          class="w-full sm:w-auto flex items-center gap-2"
          (click)="editPet.emit(pet())"
        >
          <mat-icon>edit</mat-icon>
          <span>{{ 'PET_DETAIL.EDIT' | translate }}</span>
        </button>

        <button
          [attr.data-testid]="TEST_IDS.petDetail.deleteButton"
          mat-stroked-button
          class="w-full sm:w-auto btn-danger-stroked flex items-center gap-2"
          (click)="deletePet.emit(pet())"
          [disabled]="statusUpdating()"
        >
          <mat-icon>delete</mat-icon>
          <span>{{ 'PET_DETAIL.DELETE' | translate }}</span>
        </button>
      }
    </div>
  `,
})
export class PetActionButtonsComponent {
  protected readonly TEST_IDS = TEST_IDS;
  readonly pet = input.required<PetEntity>();
  readonly showFound = input.required<boolean>();
  readonly showManage = input.required<boolean>();
  readonly statusUpdating = input.required<boolean>();

  readonly reportSighting = output<string>();
  readonly changeStatus = output<PetEntity>();
  readonly editPet = output<PetEntity>();
  readonly deletePet = output<PetEntity>();
}
