import { MapsViewComponent } from '@/shared';
import { SightingCreate } from '@/sightings';
import { DatePipe } from '@angular/common';
import { Component, inject, input, output } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { MatIcon } from '@angular/material/icon';
import { TranslatePipe } from '@ngx-translate/core';
import { SightingDto } from '@pawdar/shared';

@Component({
  selector: 'app-pet-sightings-list',
  imports: [MatIcon, DatePipe, TranslatePipe, MatButton, MapsViewComponent],
  templateUrl: './pet-sightings-list.html',
  host: {
    class: 'block',
  },
})
export class PetSightingsList {
  public readonly sightings = input.required<SightingDto[]>();
  public readonly petId = input.required<string>();
  public readonly isOwner = input.required<boolean>();

  public readonly createSighting = output<{
    message: string;
    location: { lat: number; lng: number };
  }>();

  readonly #dialog = inject(MatDialog);

  protected handleSightingClick() {
    this.#dialog
      .open(SightingCreate, {
        data: { petId: this.petId() },
        width: '500px',
      })
      .afterClosed()
      .subscribe((result) => {
        if (result) {
          this.createSighting.emit(result);
        }
      });
  }
}
