import { Component, computed, input, output } from '@angular/core';
import { MatButton, MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { TranslatePipe } from '@ngx-translate/core';
import { PetEntity } from '../../../../features/pets/entities/pet.entity';
import { PetStatusChipComponent } from '../pet-status-chip/pet-status-chip';

@Component({
  selector: 'app-pet-card',
  imports: [MatButton, MatIconButton, TranslatePipe, MatIcon, PetStatusChipComponent],
  template: `
    @let petTemplate = pet();

    <div class="relative group">
      <!-- Image header -->
      <div class="overflow-hidden">
        <img
          class="h-48 w-full md:h-56 object-cover transition duration-300 ease-out group-hover:scale-[1.03]"
          [src]="petTemplate.mainImage"
          [alt]="petTemplate.name"
          referrerpolicy="no-referrer"
        />
      </div>

      <!-- Status chip -->
      @if (showStatus()) {
        <div class="absolute left-3 top-3">
          <app-pet-status-chip [status]="petTemplate.status" />
        </div>
      }

      @if (showReport()) {
        <button
          matIconButton
          aria-label="Report"
          class="btn-danger-icon !absolute right-2 top-2 rounded-full shadow bg-surface-1 hover:bg-surface-2"
          (click)="handleReportPet(petTemplate.uid, $event)"
        >
          <mat-icon>flag</mat-icon>
        </button>
      }
    </div>

    <!-- Content -->
    <div class="p-3 md:p-4">
      <h2 class="text-lg md:text-xl font-semibold text-on-surface line-clamp-1">
        {{ petTemplate.name }}
      </h2>
      <p class="mt-1 text-sm md:text-base text-muted line-clamp-2">
        {{ description() }}
      </p>

      <div class="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted">
        <div class="inline-flex items-center gap-1">
          <mat-icon class="!text-[16px] align-middle">pets</mat-icon>
          <span>{{ petTemplate.type | translate }}</span>
        </div>
        @if (petTemplate.breed; as breed) {
          <div class="inline-flex items-center gap-1">
            <mat-icon class="!text-[16px] align-middle">badge</mat-icon>
            <span class="truncate max-w-[10rem]">{{ breed }}</span>
          </div>
        }
        @if (petTemplate.color; as color) {
          <div class="inline-flex items-center gap-1">
            <mat-icon class="!text-[16px] align-middle">palette</mat-icon>
            <span class="truncate max-w-[8rem]">{{ color }}</span>
          </div>
        }
        <div class="inline-flex items-center gap-1">
          <mat-icon class="!text-[16px] align-middle">straighten</mat-icon>
          <span>{{ petTemplate.size }}</span>
        </div>
      </div>

      <div class="mt-4 flex flex-col sm:flex-row gap-2">
        @if (showFound()) {
          @if (petTemplate.isMissing()) {
            <button
              class="w-full sm:w-auto btn-success flex items-center"
              mat-flat-button
              (click)="handleFoundPet(petTemplate.uid, $event)"
            >
              <mat-icon class="align-middle">pets</mat-icon>
              <span class="ml-2">{{ 'PET_CARD.I_FOUND_PET' | translate }}</span>
            </button>
          } @else if (petTemplate.isFound()) {
            <button
              class="w-full sm:w-auto btn-success flex items-center"
              mat-flat-button
              (click)="handleFoundPet(petTemplate.uid, $event)"
            >
              <mat-icon class="align-middle">how_to_reg</mat-icon>
              <span class="ml-2">{{ 'PET_CARD.IS_MY_PET' | translate }}</span>
            </button>
          }
        }
      </div>
    </div>
  `,
  host: {
    class: 'flex flex-col overflow-hidden rounded-lg transition hover:shadow-md',
    '[style.background-color]': "'color-mix(in oklab, var(--mat-sys-surface) 90%, transparent)'",
    '[style.border-color]':
      "showBorder() ? 'color-mix(in oklab, var(--mat-sys-outline) 35%, transparent)' : null",
    '[class.border]': 'showBorder()',
    '[class.hover:shadow-md]': 'showBorder()',
    '[class.shadow-sm]': 'showBorder()',
    '[class.border-transparent]': '!showBorder()',
  },
})
export class PetCard {
  public readonly pet = input.required<PetEntity>();
  public readonly onFound = output<string>();
  public readonly onReport = output<string>();
  public readonly showFound = input(true);
  public readonly showReport = input(true);
  public readonly showStatus = input(true);
  public readonly showBorder = input(true);

  // mainImage already computed in entity

  protected readonly description = computed(() =>
    this.pet().description && this.pet().description.trim().length > 0
      ? this.pet().description
      : 'PROFILE.NO_DESCRIPTION',
  );

  protected handleFoundPet(uid: string, event: MouseEvent) {
    event.stopPropagation();
    this.onFound.emit(uid);
  }

  protected handleReportPet(uid: string, event: MouseEvent) {
    event.stopPropagation();
    this.onReport.emit(uid);
  }
}
