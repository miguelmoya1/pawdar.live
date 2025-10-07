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
import { Loading } from '../../components';
import { Info } from '../../components/impl/info/info';
import { AUTH_SERVICE } from '../../features/auth';
import { ALL_PETS_SERVICE } from '../../features/pets';
import { CreateReportDto } from '../../features/reports/dto/create-report.dto';
import { CREATE_REPORT_SERVICE } from '../../features/reports/services/create-report.service.contract';
import { CREATE_SIGHTING_SERVICE } from '../../features/sightings';
import { ANALYTICS_SERVICE, NOTIFICATION_SERVICE, TOOLBAR_SERVICE } from '../../services';
import { CreateReportPopup } from './components/create-report-popup/create-report-popup';
import { CreateSightingPopup } from './components/create-sighting-popup/create-sighting-popup';
import { PetsMap } from './components/pet-map/pets-map';
import { PetsList } from './components/pets-list/pets-list';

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
  readonly #auth = inject(AUTH_SERVICE);
  readonly #allPets = inject(ALL_PETS_SERVICE);
  readonly #dialog = inject(MatDialog);
  readonly #router = inject(Router);
  readonly #analytics = inject(ANALYTICS_SERVICE);
  readonly #notify = inject(NOTIFICATION_SERVICE);
  readonly #createSighting = inject(CREATE_SIGHTING_SERVICE);
  readonly #createReport = inject(CREATE_REPORT_SERVICE);
  readonly #toolbar = inject(TOOLBAR_SERVICE);

  // expose resource for template loading/hasValue checks
  protected readonly petsResource = this.#allPets.petsResource;
  // derived inputs for children
  protected readonly pets = computed(() => this.#allPets.petsResource.value() ?? []);
  protected readonly currentUserId = computed(() =>
    this.#auth.userResource.hasValue() ? (this.#auth.userResource.value()?.uid ?? null) : null,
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

    effect(() => {
      console.log(this.petsResource.error());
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
      const pet = this.#allPets.petsResource.value()?.find((p) => p.uid === petId);
      if (pet && pet.ownerId === currentUserId) {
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
            location: result.location,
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
          if (!this.#auth.userResource.hasValue()) {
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
    if (!this.#auth.userResource.hasValue()) {
      const ok = await this.#auth.loginGoogle();
      if (!ok) {
        return;
      }
    }
    await this.#router.navigate(['/pets/new']);
  }
}
