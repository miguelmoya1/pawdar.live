import { Component, output } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { TranslatePipe } from '@ngx-translate/core';
import { Info } from '../../../../../../components/impl/info/info';

@Component({
  selector: 'app-pet-not-found',
  imports: [MatButton, TranslatePipe, Info],
  template: `
    <div class="container mx-auto max-w-3xl p-6">
      <app-info
        [label]="'PET_DETAIL.NOT_FOUND'"
        [description]="'PET_DETAIL.NOT_FOUND_DESC'"
        imageUrl="imgs/sad.webp"
      />
      <div class="flex justify-center mt-8">
        <button mat-flat-button color="primary" (click)="back.emit()">
          {{ 'PET_DETAIL.BACK_TO_PETS' | translate }}
        </button>
      </div>
    </div>
  `,
})
export class PetNotFoundComponent {
  readonly back = output<void>();
}
