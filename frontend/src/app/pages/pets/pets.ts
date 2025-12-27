import { APP_ROUTES } from '@/core/constants';
import { AUTH, SNACKBAR_SERVICE, TOOLBAR_SERVICE } from '@/core/services';
import { PETS, PetCard } from '@/pets';
import { Loading, ResultState } from '@/shared';
import { CREATE_REPORT, CREATE_SIGHTING_API, ReportCreate, SightingCreate } from '@/sightings';
import { CURRENT_USER } from '@/users';
import { Component, computed, effect, inject, signal } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatButtonToggle, MatButtonToggleGroup } from '@angular/material/button-toggle';
import { MatDialog } from '@angular/material/dialog';
import { MatIcon } from '@angular/material/icon';
import { Title } from '@angular/platform-browser';
import { Router } from '@angular/router';
import { PetDto } from '@pawdar/shared';
import { PetsMapComponent } from './components/pets-map/pets-map';

import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'pawdar-pets',
  imports: [
    ResultState,
    MatButton,
    MatIcon,
    Loading,
    PetCard,
    TranslatePipe,
    PetsMapComponent,
    MatButtonToggleGroup,
    MatButtonToggle,
  ],
  template: `
    @if (petsResource.error()) {
      <pawdar-result-state
        variant="error"
        label="ERROR_VIEW.LABEL"
        subtitle="ERROR_VIEW.SUBTITLE"
      />
    }

    @if (petsResource.isLoading()) {
      <pawdar-loading />
    }

    @if (petsResource.hasValue()) {
      <div class="mb-4 flex justify-end px-4">
        <mat-button-toggle-group [value]="viewMode()" (change)="viewMode.set($event.value)">
          <mat-button-toggle value="list">
            <mat-icon>list</mat-icon>
          </mat-button-toggle>
          <mat-button-toggle value="map">
            <mat-icon>map</mat-icon>
          </mat-button-toggle>
        </mat-button-toggle-group>
      </div>

      @if (viewMode() === 'list') {
        @if (petsResource.value().length) {
          <div
            class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 px-4 pb-20"
          >
            @for (pet of petsResource.value(); track pet.id) {
              <pawdar-pet-card
                [pet]="pet"
                [showReportButton]="pet.ownerId !== userId()"
                [showSightingButton]="pet.ownerId !== userId()"
                (cardClick)="handleCardClick(pet)"
                (sightingClick)="handleSightingClick(pet)"
                (reportClick)="handleReportClick(pet)"
              />
            }
          </div>
        } @else {
          <pawdar-result-state
            [label]="'EMPTY_PETS.LABEL' | translate"
            [subtitle]="'EMPTY_PETS.SUBTITLE' | translate"
          />
        }
      } @else {
        <pawdar-pets-map [pets]="petsResource.value()!" (petClick)="handleCardClick($event)" />
      }
    }

    <button
      animate.enter="fade-in-up"
      mat-flat-button
      class="fixed! bottom-8 right-8"
      (click)="handleAddPet()"
    >
      <mat-icon>add</mat-icon>
      Add Pet
    </button>
  `,
})
class Pets {
  readonly #title = inject(Title);
  readonly #router = inject(Router);
  readonly #toolbarService = inject(TOOLBAR_SERVICE);
  readonly #auth = inject(AUTH);
  readonly #dialog = inject(MatDialog);
  readonly #createReport = inject(CREATE_REPORT);
  readonly #createSighting = inject(CREATE_SIGHTING_API);
  readonly #snackbar = inject(SNACKBAR_SERVICE);
  readonly #currentUser = inject(CURRENT_USER);

  protected readonly userId = computed(() =>
    this.#currentUser.current.hasValue() ? this.#currentUser.current.value()?.id : '',
  );

  protected readonly viewMode = signal<'list' | 'map'>('list');

  constructor() {
    // TODO: Translate
    this.#title.setTitle('PAWDAR - All Pets');

    effect((cleanup) => {
      this.#toolbarService.title.set('PAWDAR - All Pets');
      this.#toolbarService.showProfileButton.set(true);
      this.#toolbarService.showNotificationButton.set(true);
      this.#toolbarService.showAdminButton.set(true);

      cleanup(() => {
        this.#toolbarService.reset();
      });
    });
  }

  readonly #pets = inject(PETS);

  protected readonly petsResource = this.#pets.pets;

  protected async handleAddPet() {
    let isLoggedIn = this.#auth.isLoggedIn();

    if (!isLoggedIn) {
      isLoggedIn = await this.#auth.loginGoogle();
    }

    if (isLoggedIn) {
      this.#router.navigate(APP_ROUTES.PETS.NEW());
    }
  }

  protected handleSightingClick(pet: PetDto) {
    this.#dialog
      .open(SightingCreate, {
        data: { petId: pet.id },
        width: '500px',
      })
      .afterClosed()
      .subscribe(async (result) => {
        console.log(result);
        if (result) {
          try {
            await this.#createSighting.create({
              petId: pet.id,
              message: result.message,
              latitude: result.location.lat,
              longitude: result.location.lng,
            });
            this.#snackbar.success('SIGHTING.SUCCESS');
          } catch (error) {
            console.error(error);
          }
        }
      });
  }

  protected handleReportClick(pet: PetDto) {
    this.#dialog
      .open(ReportCreate, {
        data: { petId: pet.id },
        width: '500px',
      })
      .afterClosed()
      .subscribe(async (result) => {
        if (result) {
          try {
            await this.#createReport.create({
              petId: pet.id,
              reason: result.reason,
              message: result.message,
            });
            this.#snackbar.success('REPORT.SUCCESS');
          } catch (error) {
            // Error handling
            console.error(error);
          }
        }
      });
  }

  protected handleCardClick(pet: PetDto) {
    this.#router.navigate(APP_ROUTES.PETS.DETAIL(pet.id));
  }
}

export default Pets;
