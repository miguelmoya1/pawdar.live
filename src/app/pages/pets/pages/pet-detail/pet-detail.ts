import { afterNextRender, Component, computed, effect, inject, input, signal } from '@angular/core';
import { MatIconButton } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { MatIcon } from '@angular/material/icon';
import { Router } from '@angular/router';
import { PetStatus } from '@dataconnect/generated';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { Loading } from '../../../../components';
import {
  ConfirmDialog,
  type ConfirmDialogResult,
} from '../../../../components/impl/confirm-dialog/confirm-dialog';
import { ImagePreviewDialog } from '../../../../components/impl/image-preview-dialog/image-preview-dialog';
import { TEST_IDS } from '../../../../constants/test-ids';
import { AUTH_SERVICE } from '../../../../features/auth';
import {
  ALL_PETS_SERVICE,
  DELETE_PET_SERVICE,
  PET_SERVICE,
  PetEntity,
  UPDATE_PET_SERVICE,
} from '../../../../features/pets';
import { CreateReportDto } from '../../../../features/reports/dto/create-report.dto';
import { CREATE_REPORT_SERVICE } from '../../../../features/reports/services/create-report.service.contract';
import { CREATE_SIGHTING_SERVICE, SIGHTINGS_SERVICE } from '../../../../features/sightings';
import { ANALYTICS_SERVICE, NOTIFICATION_SERVICE, TOOLBAR_SERVICE } from '../../../../services';
import { UpdateStatusPopup } from '../../../profile/components/update-status-popup/update-status-popup';
import { CreateReportPopup } from '../../components/create-report-popup/create-report-popup';
import { CreateSightingPopup } from '../../components/create-sighting-popup/create-sighting-popup';
import { LastSeenMapComponent } from './components/last-seen-map/last-seen-map';
import { PetActionButtonsComponent } from './components/pet-action-buttons/pet-action-buttons';
import { PetAttributesComponent } from './components/pet-attributes/pet-attributes';
import { PetDescriptionComponent } from './components/pet-description/pet-description';
import { PetHeaderComponent } from './components/pet-header/pet-header';
import { PetNotFoundComponent } from './components/pet-not-found/pet-not-found';
import { SightingsListComponent } from './components/sightings-list/sightings-list';

@Component({
  selector: 'app-pet-detail',
  imports: [
    PetHeaderComponent,
    PetAttributesComponent,
    PetDescriptionComponent,
    LastSeenMapComponent,
    SightingsListComponent,
    Loading,
    PetNotFoundComponent,
    PetActionButtonsComponent,
    MatIconButton,
    MatIcon,
    TranslatePipe,
  ],
  template: `
    @if (petResource.isLoading()) {
      <app-loading variant="bar" />
    }

    @if (!petResource.isLoading() && !petResource.hasValue()) {
      <app-pet-not-found (back)="goToPets()" />
    }

    @if (petResource.hasValue()) {
      @let pet = petResource.value();

      <div
        [attr.data-testid]="TEST_IDS.petDetail.container"
        class="container mx-auto max-w-3xl p-4 sm:p-6"
      >
        <main>
          <app-pet-header
            [name]="pet.name"
            [status]="pet.status"
            [imageUrl]="pet.mainImage"
            (openImage)="openImage(pet)"
          >
            @if (actionsVisibility().report) {
              <button
                [attr.data-testid]="TEST_IDS.petDetail.createReportButton"
                header-actions
                mat-icon-button
                (click)="reportPet(pet.uid)"
                [attr.aria-label]="'PET_DETAIL.REPORT' | translate"
              >
                <mat-icon>flag</mat-icon>
              </button>
            }
          </app-pet-header>

          <app-pet-action-buttons
            [pet]="pet"
            [showFound]="actionsVisibility().found"
            [showManage]="actionsVisibility().manage"
            [statusUpdating]="statusUpdating()"
            (reportSighting)="reportSighting($event)"
            (changeStatus)="changeStatus($event)"
            (editPet)="editPet($event)"
            (deletePet)="deletePet($event)"
          />

          <app-pet-attributes
            [type]="pet.type"
            [breed]="pet.breed"
            [ageLabel]="pet.ageLabel"
            [sex]="pet.sex"
            [color]="pet.color"
            [size]="pet.size"
          />

          <app-pet-description [description]="pet.description" />

          @if (pet.location) {
            @defer (on idle; hydrate on viewport; hydrate on interaction) {
              <app-last-seen-map
                [name]="pet.name"
                [center]="center()"
                [zoom]="zoom()"
                [options]="options()"
                [lastUpdated]="lastPetUpdated()"
              />
            } @placeholder {
              <app-loading variant="block" />
            }
          }
        </main>

        @defer (on viewport; prefetch on idle) {
          <app-sightings-list [loading]="sightingsResource.isLoading()" [items]="sightingsVm()" />
        } @placeholder {
          <app-loading variant="block" />
        }
      </div>
    }
  `,
})
export class PetDetail {
  protected readonly TEST_IDS = TEST_IDS;

  public readonly petId = input<string>();
  readonly #petService = inject(PET_SERVICE);
  readonly #dialog = inject(MatDialog);
  readonly #createSighting = inject(CREATE_SIGHTING_SERVICE);
  readonly #sightingsService = inject(SIGHTINGS_SERVICE);
  readonly #notify = inject(NOTIFICATION_SERVICE);
  readonly #auth = inject(AUTH_SERVICE);
  readonly #createReport = inject(CREATE_REPORT_SERVICE);
  readonly #analytics = inject(ANALYTICS_SERVICE);
  readonly #toolbar = inject(TOOLBAR_SERVICE);
  readonly #updatePetService = inject(UPDATE_PET_SERVICE);
  readonly #deletePetService = inject(DELETE_PET_SERVICE);
  readonly #allPetsService = inject(ALL_PETS_SERVICE);
  readonly #i18n = inject(TranslateService);
  readonly #router = inject(Router);
  protected readonly loaded = signal(false);

  protected readonly statusUpdating = signal(false);
  protected readonly petResource = this.#petService.petResource;
  protected readonly lastPetUpdated = computed(() => {
    if (!this.petResource.hasValue()) {
      return null;
    }

    const pet = this.petResource.value();
    return pet?.lastLocationUpdate?.toDate() || null;
  });

  protected readonly center = computed((): google.maps.LatLngLiteral => {
    if (!this.petResource.hasValue()) {
      return {
        lat: 0,
        lng: 0,
      };
    }

    const pet = this.petResource.value();

    return {
      lat: pet.location?.latitude || 0,
      lng: pet.location?.longitude || 0,
    };
  });

  protected readonly zoom = signal(16);
  protected readonly options = signal<google.maps.MapOptions>({
    disableDefaultUI: true,
    zoomControl: false,
  });

  protected readonly sightingsResource = this.#sightingsService.sightingsResource;

  protected readonly sightingsVm = computed(() => {
    if (!this.sightingsResource.hasValue()) {
      return [];
    }

    return this.sightingsResource.value().map((s) => ({
      uid: s.uid,
      reporterName: s.reporter.username,
      message: s.message,
      createdAt: s.createdAt.toDate(),
      location: s.location ? { lat: s.location.latitude, lng: s.location.longitude } : null,
    }));
  });

  protected readonly actionsVisibility = computed(() => {
    if (this.petResource.isLoading() || !this.petResource.hasValue()) {
      return { found: false, report: false, manage: false } as const;
    }
    const pet = this.petResource.value();
    const user = this.#auth.userResource.hasValue() ? this.#auth.userResource.value() : undefined;
    const userId = user?.uid;
    const isOwner = !!user && pet.owner.id === user.uid;

    const found = pet.status !== PetStatus.SAFE && pet.owner.id !== userId; // show "I found" button
    const report = pet.owner.id !== userId; // allow reporting if not owner
    const manage = !!user && (isOwner || user.isAdmin()); // management actions
    return { found, report, manage } as const;
  });

  constructor() {
    effect((cleanup) => {
      this.#petService.currentPetId.set(this.petId() || null);
      this.#sightingsService.currentPetId.set(this.petId() || null);

      // Track screen view on enter
      const id = this.petId();
      if (id) {
        this.#analytics.screenView('pet_detail', { pet_id: id });
      }

      cleanup(() => {
        this.#petService.currentPetId.set(null);
        this.#sightingsService.currentPetId.set(null);
        if (id) {
          this.#analytics.logEvent('leave_pet_detail', { pet_id: id });
        }
      });
    });

    afterNextRender(() => {
      this.loaded.set(true);
    });

    effect((cleanup) => {
      this.#toolbar.showBackButton.set(true);
      this.#toolbar.showProfileIcon.set(true);
      this.#toolbar.showAdminButton.set(true);

      cleanup(() => {
        this.#toolbar.reset();
      });
    });

    // Hide back button if there's an error (direct deep link or removed pet)
    effect(() => {
      this.#toolbar.showBackButton.set(this.petResource.isLoading() || this.petResource.hasValue());
    });
  }

  protected openImage(pet: PetEntity) {
    const alt = `${pet.name}`;
    this.#dialog.open(ImagePreviewDialog, {
      data: { src: pet.mainImage, alt },
      panelClass: 'image-preview-dialog-panel',
    });
  }

  protected changeStatus(pet: PetEntity) {
    if (!pet?.uid) return;
    this.statusUpdating.set(true);
    const dialogRef = this.#dialog.open(UpdateStatusPopup);
    dialogRef
      .afterClosed()
      .subscribe(async (result?: { status: PetStatus; location?: google.maps.LatLngLiteral }) => {
        if (!result?.status) {
          this.statusUpdating.set(false);
          return;
        }
        try {
          if (result.status === PetStatus.MISSING && result.location) {
            await this.#updatePetService.markAsMissing(pet.uid, { location: result.location });
          } else if (result.status === PetStatus.FOUND && result.location) {
            await this.#updatePetService.markAsFound(pet.uid, { location: result.location });
          } else if (result.status === PetStatus.SAFE) {
            await this.#updatePetService.markAsSafe(pet.uid);
          }

          // Wait for the resource to reload before showing notification
          await this.#petService.reload();

          // Show notification after reload completes
          if (result.status === PetStatus.MISSING) {
            this.#notify.success('NOTIFY.PET_MISSING');
          } else if (result.status === PetStatus.FOUND) {
            this.#notify.success('NOTIFY.PET_FOUND');
          } else if (result.status === PetStatus.SAFE) {
            this.#notify.success('NOTIFY.PET_SAFE');
          }

          this.#analytics.logEvent('pet_status_changed', {
            pet_id: pet.uid,
            new_status: result.status,
          });
        } catch (e) {
          this.#notify.error('NOTIFY.ERROR');
          this.#analytics.error('pets', 'update_status', e, { pet_id: pet.uid });
        } finally {
          this.statusUpdating.set(false);
        }
      });
  }

  protected editPet(pet: PetEntity) {
    if (!pet?.uid) return;
    this.#router.navigate(['/pets', pet.uid, 'edit']);
  }

  protected deletePet(pet: PetEntity) {
    if (!pet?.uid) return;
    const title = 'PET_DETAIL.DELETE_CONFIRM_TITLE';
    const message = 'PET_DETAIL.DELETE_CONFIRM';
    this.#dialog
      .open(ConfirmDialog, {
        data: {
          title,
          message: this.#i18n.instant(message, { name: pet.name }),
          confirmLabel: 'COMMON.CONFIRM_DELETE',
          confirmColor: 'warn',
        },
      })
      .afterClosed()
      .subscribe(async (result: ConfirmDialogResult) => {
        if (!result?.confirmed) return;
        this.statusUpdating.set(true);
        try {
          await this.#deletePetService.delete(pet.uid);
          this.#notify.success('NOTIFY.PET_DELETED');
          this.#petService.currentPetId.set(null);
          this.#allPetsService.reload();
          this.#router.navigate(['/pets']);
        } catch (e) {
          this.#notify.error('NOTIFY.ERROR');
        } finally {
          this.statusUpdating.set(false);
        }
      });
  }

  protected async reportSighting(petId: string) {
    this.#analytics.logEvent('start_report_sighting', { pet_id: petId });
    const dialogRef = this.#dialog.open(CreateSightingPopup, {
      width: '640px',
      maxWidth: '95vw',
      data: { petId, source: 'detail' },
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
          this.#sightingsService.reload();
          this.#analytics.sightingCreated(petId);
        } catch (e) {
          this.#notify.error('NOTIFY.ERROR');
          this.#analytics.error('sightings', 'create', e, { pet_id: petId });
        }
      });
  }

  protected async reportPet(petId: string) {
    this.#analytics.logEvent('start_report_pet', { pet_id: petId });
    const dialogRef = this.#dialog.open(CreateReportPopup, {
      width: '640px',
      maxWidth: '95vw',
      data: { petId, source: 'detail' },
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

  protected goToPets() {
    this.#router.navigate(['/pets']);
  }
}
