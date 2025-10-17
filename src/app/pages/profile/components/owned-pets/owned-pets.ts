import { ChangeDetectionStrategy, Component, input, model } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { Info } from '../../../../components';
import { TEST_IDS } from '../../../../constants/test-ids';
import { PetEntity } from '../../../../features/pets';
import { PetStatusChipComponent } from '../../../pets/components/pet-status-chip/pet-status-chip';

@Component({
  selector: 'app-owned-pets',
  imports: [TranslatePipe, Info, RouterLink, PetStatusChipComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div 
      class="mt-6 grid gap-4 sm:gap-5 grid-cols-1 sm:grid-cols-2 xl:grid-cols-3"
      [attr.data-testid]="TEST_IDS.profile.ownedPetsContainer"
    >
      @for (pet of pets(); track pet.uid) {
        <a
          class="group relative flex flex-col rounded-xl border border-outline bg-surface-1 p-3 md:p-4 shadow-sm transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 hover:shadow-md hover:border-outline hover:bg-surface-2 cursor-pointer"
          [routerLink]="['/pets', pet.uid]"
          [attr.data-testid]="TEST_IDS.profile.petCard + '-' + pet.uid"
        >
          @if (pet.underReview()) {
            <div
              class="absolute top-2 left-2 rounded-md bg-[var(--mat-sys-tertiary-container)] text-[var(--mat-sys-on-tertiary-container)] text-xs font-medium px-2 py-1 shadow-sm"
            >
              {{ 'OWNED_PETS.UNDER_REVIEW' | translate }}
            </div>
          }
          @if (pet.isArchived()) {
            <div
              class="absolute top-2 left-2 rounded-md bg-[var(--mat-sys-error-container)] text-[var(--mat-sys-on-error-container)] text-xs font-medium px-2 py-1 shadow-sm"
            >
              {{ 'OWNED_PETS.ARCHIVED' | translate }}
            </div>
          }
          <div class="flex gap-3 md:gap-4">
            <div
              class="bg-center bg-no-repeat bg-cover rounded-lg w-20 h-20 md:w-24 md:h-24 shadow-sm ring-1 ring-outline-variant/40 group-hover:ring-outline-variant/70 transition-colors shrink-0"
              [style.background-image]="'url(' + pet.mainImage + ')'"
            ></div>
            <div class="relative min-w-0 flex-1">
              <div class="flex items-start">
                <p
                  class="min-w-0 flex-1 text-base md:text-[1.05rem] font-semibold leading-snug tracking-tight line-clamp-1 text-on-surface"
                >
                  {{ pet.name }}
                </p>
                <div class="ml-2 -mt-1 shrink-0">
                  <app-pet-status-chip [status]="pet.status" />
                </div>
              </div>
              <p class="mt-1 text-xs text-muted line-clamp-2 md:line-clamp-2">
                {{ pet.description || ('PROFILE.NO_DESCRIPTION' | translate) }}
              </p>
              <div
                class="hidden sm:flex absolute right-0 bottom-0 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 text-muted transition-opacity text-lg font-light pr-1"
                aria-hidden="true"
              >
                ›
              </div>
            </div>
          </div>
        </a>
      } @empty {
        <div class="col-span-full">
          <app-info
            label="OWNED_PETS.NO_PETS"
            description="OWNED_PETS.NO_PETS_DESCRIPTION"
            imageUrl="imgs/sad.webp"
          />
        </div>
      }
    </div>
  `,
})
export class OwnedPets {
  protected readonly TEST_IDS = TEST_IDS;
  public readonly disabled = model<boolean>(false);
  public readonly pets = input.required<PetEntity[]>();
}
