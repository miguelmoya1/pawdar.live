import { CURRENT_USER } from '@/core/services';
import { PET } from '@/pets';
import { MapsViewComponent } from '@/shared';
import { ReportCreate, SightingCreate } from '@/sightings';
import { DatePipe } from '@angular/common';
import { Component, computed, inject, input, signal } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { MatIcon } from '@angular/material/icon';
import { MatProgressBar } from '@angular/material/progress-bar';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'pawdar-pet-detail',
  imports: [MatIcon, DatePipe, TranslatePipe, MatProgressBar, MatButton, MapsViewComponent],
  templateUrl: './pet-detail.html',
})
export class PetDetail {
  public readonly petId = input.required<string>();

  readonly #currentUser = inject(CURRENT_USER);
  readonly #pet = inject(PET);
  readonly #dialog = inject(MatDialog);

  protected readonly petResource = this.#pet.getCurrent(this.petId);
  protected readonly isOwner = computed(
    () => this.#currentUser.current.value()?.id === this.petResource.value()?.ownerId,
  );
  protected readonly images = computed(() => this.petResource.value()?.imagesUrl || []);
  protected readonly sightings = computed(() => this.petResource.value()?.sightings || []);
  protected readonly hasLocation = computed(() => {
    const pet = this.petResource.value();
    return !!(pet?.latitude && pet?.longitude);
  });

  protected readonly currentImageIndex = signal(0);

  protected nextImage(total: number) {
    this.currentImageIndex.update((val) => (val + 1) % total);
  }

  protected prevImage(total: number) {
    this.currentImageIndex.update((val) => (val - 1 + total) % total);
  }

  protected getStatusClass(status: string) {
    switch (status) {
      case 'LOST':
        return 'bg-error text-on-error';
      case 'FOUND':
        return 'bg-primary text-on-primary';
      default:
        return 'bg-tertiary text-on-tertiary';
    }
  }
  protected formatDistance(meters: number): string {
    if (meters < 1000) {
      return `${Math.round(meters)} m`;
    }
    return `${(meters / 1000).toFixed(1)} km`;
  }

  protected handleReportClick() {
    this.#dialog.open(ReportCreate, {
      data: { petId: this.petId() },
      width: '500px',
    });
  }

  protected handleSightingClick() {
    this.#dialog.open(SightingCreate, {
      data: { petId: this.petId() },
      width: '500px',
    });
  }
}
