import { CURRENT_USER } from '@/core/services';
import { PET, PetStatusDialog, UPDATE_PET_STATUS } from '@/pets';
import { ImagesCarousel, Loading, MapsViewComponent, UserDisplay } from '@/shared';
import {
  CREATE_REPORT,
  CREATE_SIGHTING_API,
  ReportCreate,
  SightingCreate,
  SightingsList,
} from '@/sightings';
import { Component, computed, effect, inject, input } from '@angular/core';
import { MatButton, MatIconButton } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { MatIcon } from '@angular/material/icon';
import { Router } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'pawdar-pet-detail',
  imports: [
    MatIcon,
    TranslatePipe,
    MatButton,
    MatIconButton,
    ImagesCarousel,
    UserDisplay,
    SightingsList,
    MapsViewComponent,
    Loading,
  ],
  templateUrl: './pet-detail.html',
})
export class PetDetail {
  public readonly petId = input.required<string>();

  readonly #currentUser = inject(CURRENT_USER);
  readonly #pet = inject(PET);
  readonly #dialog = inject(MatDialog);

  readonly #createReport = inject(CREATE_REPORT);
  readonly #createSighting = inject(CREATE_SIGHTING_API);
  readonly #updatePetStatus = inject(UPDATE_PET_STATUS);
  readonly #router = inject(Router);

  protected readonly petResource = this.#pet.current;
  protected readonly isOwner = computed(
    () => this.#currentUser.current.value()?.id === this.petResource.value()?.ownerId,
  );
  protected readonly images = computed(() => this.petResource.value()?.imagesUrl || []);
  protected readonly sightings = computed(() => this.petResource.value()?.sightings || []);
  protected readonly hasLocation = computed(() => {
    const pet = this.petResource.value();
    return !!(pet?.latitude && pet?.longitude);
  });

  constructor() {
    effect(() => {
      this.#pet.petId.set(this.petId());
    });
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
    const dialogRef = this.#dialog.open(ReportCreate, {
      data: { petId: this.petId() },
      width: '500px',
    });

    dialogRef.componentRef?.setInput('isLoading', false);

    dialogRef.componentInstance.submitReport.subscribe(async (result) => {
      dialogRef.componentRef?.setInput('isLoading', true);
      try {
        await this.#createReport.create({
          petId: this.petId(),
          reason: result.reason,
          message: result.message,
        });
        dialogRef.close();
      } catch (error) {
        console.error(error);
        dialogRef.componentRef?.setInput('isLoading', false);
      }
    });
  }

  protected handleAddSightingClick() {
    this.#dialog
      .open(SightingCreate, {
        data: { petId: this.petId() },
        width: '500px',
      })
      .afterClosed()
      .subscribe(async (result) => {
        if (result) {
          try {
            await this.#createSighting.create({
              petId: this.petId(),
              message: result.message,
              latitude: result.location.lat,
              longitude: result.location.lng,
            });
          } catch (error) {
            console.error(error);
          }
        }
      });
  }

  protected handleEditClick() {
    this.#router.navigate(['/pets', this.petId(), 'edit']);
  }

  protected handleStatusClick() {
    this.#dialog
      .open(PetStatusDialog, {
        data: { status: this.petResource.value()?.status },
        width: '500px',
      })
      .afterClosed()
      .subscribe(async (result) => {
        if (result) {
          try {
            await this.#updatePetStatus.updateStatus(this.petId(), {
              status: result.status,
              latitude: result.latitude,
              longitude: result.longitude,
            });
            this.#pet.reload();
          } catch (error) {
            console.error(error);
          }
        }
      });
  }
}
