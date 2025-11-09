import { ANALYTICS_SERVICE, Info, Loading, SNACKBAR_SERVICE, TOOLBAR_SERVICE } from '@/shared';
import { CURRENT_USER } from '@/users';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  viewChild,
} from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { MatIcon } from '@angular/material/icon';
import { MatTab, MatTabChangeEvent, MatTabGroup } from '@angular/material/tabs';
import { Router } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { AUTH } from 'src/app/core/services';
import { CREATE_REPORT_SERVICE, CreateReportDto } from '../../reports';
import { CREATE_SIGHTING_SERVICE } from '../../sightings';
import { ALL_PETS_SERVICE } from '../data-access/all-pets/all-pets.service.contract';
import { CreateReportPopup } from '../ui/create-report-popup/create-report-popup';
import { CreateSightingPopup } from '../ui/create-sighting-popup/create-sighting-popup';
import { PetsMap } from '../ui/pet-map/pets-map';
import { PetsList } from '../ui/pets-list/pets-list';

@Component({
  selector: 'app-pets-home',
  imports: [
    MatTabGroup,
    MatTab,
    PetsList,
    PetsMap,
    MatIcon,
    MatButton,
    TranslatePipe,
    Loading,
    Info,
  ],
  host: {
    class: 'block relative h-full',
  },
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <mat-tab-group class="h-full" (selectedTabChange)="onTabChange($event)">
      <mat-tab label="{{ 'PETS.TABS.LIST' | translate }}">
        <div class="mx-4 md:mx-1">
          @if (petsResource.isLoading()) {
            <app-loading variant="bar" />
          } @else if (petsResource.hasValue()) {
            <app-pets-list
              [pets]="pets()"
              [currentUserId]="currentUserId()"
              (petClick)="goToPetDetail($event)"
              (sighting)="reportSighting($event)"
              (report)="reportPet($event)"
            />
          }
          @if (petsResource.error()) {
            <div class="py-12">
              <app-info
                [label]="'PETS.ERROR'"
                [description]="'PETS.ERROR_DESCRIPTION'"
                imageUrl="imgs/sad.webp"
              />
            </div>
          }
        </div>
      </mat-tab>

      <mat-tab label="{{ 'PETS.TABS.MAP' | translate }}">
        @defer (on idle; hydrate on interaction; hydrate on viewport) {
          <app-pets-map />
        } @placeholder {
          <app-loading variant="block" />
        }
      </mat-tab>
    </mat-tab-group>

    <button
      [matButton]="'filled'"
      animate.enter="animate-enter"
      class="!fixed right-8 bottom-8 !z-50"
      (click)="openNewPet()"
    >
      <mat-icon>add</mat-icon>
      <span>{{ 'NEW_PET.TITLE' | translate }}</span>
    </button>
  `,
})
export class PetsPage {
  readonly mapComp = viewChild(PetsMap);

  // services
  readonly #auth = inject(AUTH);
  readonly #allPets = inject(ALL_PETS_SERVICE);
  readonly #dialog = inject(MatDialog);
  readonly #router = inject(Router);
  readonly #analytics = inject(ANALYTICS_SERVICE);
  readonly #notify = inject(SNACKBAR_SERVICE);
  readonly #createSighting = inject(CREATE_SIGHTING_SERVICE);
  readonly #createReport = inject(CREATE_REPORT_SERVICE);
  readonly #toolbar = inject(TOOLBAR_SERVICE);
  readonly #currentUser = inject(CURRENT_USER);

  // expose resource for template loading/hasValue checks
  protected readonly petsResource = this.#allPets.petsResource;
  // derived inputs for children
  protected readonly pets = computed(() => this.#allPets.petsResource.value() ?? []);
  protected readonly currentUserId = computed(() =>
    this.#currentUser.current.hasValue() ? (this.#currentUser.current.value()?.uid ?? null) : null,
  );

  constructor() {
    effect((cleanup) => {
      this.#toolbar.showBrand.set(true);
      this.#toolbar.showLoginIcon.set(true);
      this.#toolbar.showProfileIcon.set(true);
      this.#toolbar.showAdminButton.set(true);
      this.#toolbar.showNotificationsIcon.set(true);

      cleanup(() => this.#toolbar.reset());
    });
  }

  // handlers for children
  protected async goToPetDetail(uid: string) {
    this.#analytics.logEvent('pet_card_click', {
      pet_id: uid,
      source: 'pets_list',
    });
    await this.#router.navigate(['pets', uid]);
  }

  protected reportSighting(petId: string) {
    // Prevent reporting a sighting for own pet
    const currentUserId = this.currentUserId();
    if (currentUserId) {
      const pet = this.#allPets.petsResource.value()?.find((p) => p.id === petId);
      if (pet && pet.owner.id === currentUserId) {
        this.#notify.error('NOTIFY.SIGHTING_OWN_PET');
        return;
      }
    }

    this.#analytics.logEvent('start_report_sighting', { pet_id: petId });
    const dialogRef = this.#dialog.open(CreateSightingPopup, {
      width: '640px',
      maxWidth: '95vw',
      data: { petId, source: 'list' },
    });
    dialogRef
      .afterClosed()
      .subscribe(async (result?: { message: string; location: google.maps.LatLngLiteral }) => {
        if (!result) return;
        try {
          await this.#createSighting.create({
            petId,
            message: result.message,
            latitude: result.location.lat,
            longitude: result.location.lng,
          });
          this.#notify.success('NOTIFY.SIGHTING_CREATED');
          this.#analytics.sightingCreated(petId);
        } catch (e) {
          if (e instanceof Error && e.message === 'login-failed') {
            this.#notify.error('NOTIFY.REPORT_LOGIN_REQUIRED');
          } else {
            this.#notify.error('NOTIFY.ERROR');
          }
          this.#analytics.error('sightings', 'create', e, { pet_id: petId });
        }
      });
  }

  protected async reportPet(petId: string) {
    this.#analytics.logEvent('start_report_pet', { pet_id: petId });
    const dialogRef = this.#dialog.open(CreateReportPopup, {
      width: '640px',
      maxWidth: '95vw',
      data: { petId, source: 'list' },
    });

    dialogRef
      .afterClosed()
      .subscribe(async (result?: { reason: CreateReportDto['reason']; message: string }) => {
        if (!result) return;
        try {
          if (!this.#auth.isLogged()) {
            const ok = await this.#auth.loginGoogle();
            if (!ok) {
              throw new Error('login-failed');
            }
          }

          const dto: CreateReportDto = {
            petId,
            reason: result.reason,
            message: result.message,
          };
          await this.#createReport.create(dto);
          this.#notify.success('NOTIFY.REPORT_CREATED');
          this.#analytics.reportCreated(petId, result.reason);
        } catch (e) {
          if (e instanceof Error && e.message === 'login-failed') {
            this.#notify.error('NOTIFY.REPORT_LOGIN_REQUIRED');
          } else {
            this.#notify.error('NOTIFY.ERROR');
          }
          this.#analytics.error('reports', 'create', e, { pet_id: petId });
        }
      });
  }

  protected onTabChange(event: MatTabChangeEvent) {
    if (event.index === 1) {
      this.mapComp()?.refresh();
    }
  }

  protected async openNewPet() {
    if (!this.#auth.isLogged()) {
      const ok = await this.#auth.loginGoogle();
      if (!ok) {
        return;
      }
    }
    await this.#router.navigate(['/pets/new']);
  }
}
