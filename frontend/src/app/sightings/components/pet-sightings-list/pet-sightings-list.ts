import { MapsViewComponent } from '@/shared';
import { DatePipe } from '@angular/common';
import { Component, input, output } from '@angular/core';
import { MatButton } from '@angular/material/button';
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

  public readonly addSightingClick = output<void>();

  protected handleSightingClick() {
    this.addSightingClick.emit();
  }
}
