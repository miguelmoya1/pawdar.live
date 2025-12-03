import { DatePipe, SlicePipe } from '@angular/common';
import { Component, input, output, signal } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { TranslatePipe } from '@ngx-translate/core';
import { PetDto, PetStatus } from '@pawdar/shared';

@Component({
  selector: 'pawdar-pet-card',
  imports: [DatePipe, SlicePipe, MatIcon, TranslatePipe, MatButton],
  template: `
    <article
      (click)="cardClick.emit(pet())"
      class="group relative flex flex-col h-full cursor-pointer transition-all duration-300 hover:shadow-xl border overflow-hidden min-h-[250px] min-w-[250px]"
      style="
        background-color: var(--mat-sys-surface);
        border-radius: var(--mat-sys-corner-extra-large);
        border-color: var(--mat-sys-outline-variant);
        color: var(--mat-sys-on-surface);
      "
    >
      @if (pet().status === 'MISSING' || pet().status === 'FOUND') {
        <div
          class="absolute top-4 left-4 z-10 px-3 py-1.5 text-xs font-bold tracking-wider uppercase shadow-md rounded-full transition-transform group-hover:scale-105"
          [style]="getStatusStyle(pet().status)"
        >
          {{
            (pet().status === 'MISSING' ? 'PET_CARD.STATUS_MISSING' : 'PET_CARD.STATUS_FOUND')
              | translate
          }}
        </div>
      }

      <div class="absolute top-4 right-4 z-10 flex gap-2">
        @if (showReportButton()) {
          <button
            (click)="$event.stopPropagation(); reportClick.emit(pet())"
            class="w-9 h-9 rounded-full backdrop-blur-md transition-colors flex items-center justify-center hover:bg-red-500 hover:text-white shadow-sm cursor-pointer"
            style="background-color: rgba(0,0,0,0.3); color: white;"
            [title]="'PET_CARD.REPORT_POST' | translate"
          >
            <mat-icon>flag</mat-icon>
          </button>
        }
      </div>

      <div class="relative aspect-4/5 bg-gray-200 overflow-hidden">
        <img
          [src]="pet().imagesUrl[currentIndex()]"
          [alt]="pet().name"
          class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />

        <div
          class="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent opacity-90"
        ></div>

        @if (pet().imagesUrl.length > 1) {
          <div
            class="absolute bottom-28 right-4 flex gap-1 z-20"
            (click)="$event.stopPropagation()"
          >
            @for (img of pet().imagesUrl; track $index) {
              <span
                class="block h-1.5 rounded-full transition-all duration-300 cursor-pointer hover:scale-125 shadow-sm"
                (click)="currentIndex.set($index)"
                [class.w-6]="currentIndex() === $index"
                [class.w-1.5]="currentIndex() !== $index"
                [class.bg-white]="currentIndex() === $index"
                [class.bg-gray-200]="currentIndex() !== $index"
              >
              </span>
            }
          </div>
        }

        <div class="absolute bottom-0 left-0 w-full p-5 text-white">
          <div class="flex justify-between items-end mb-1">
            <div>
              <h2
                class="font-bold leading-tight group-hover:text-(--mat-sys-primary-fixed) transition-colors"
                style="font-family: var(--mat-sys-headline-small-font); font-size: var(--mat-sys-headline-small-size);"
              >
                {{ pet().name }}
              </h2>

              @if (pet().distance) {
                <p class="text-white/90 text-sm font-medium flex items-center gap-1 mt-1">
                  <mat-icon>location_on</mat-icon>
                  {{
                    'PET_CARD.DISTANCE' | translate: { distance: formatDistance(pet().distance!) }
                  }}
                </p>
              } @else if (pet().latitude && pet().longitude) {
                <p class="text-white/90 text-sm font-medium flex items-center gap-1 mt-1">
                  <mat-icon>location_on</mat-icon>
                  {{ 'PET_CARD.NEAR_YOU' | translate }}
                </p>
              }
            </div>
            <div class="flex flex-col items-end text-xs font-medium text-white/80">
              <span>{{ pet().createdAt | date: 'MMM d' }}</span>
              <span>{{ getTimeAgo(pet().createdAt) }}</span>
              <div class="flex items-center gap-1 mt-1">
                @if (pet().owner.image) {
                  <img
                    [src]="pet().owner.image"
                    class="w-5 h-5 rounded-full object-cover border border-white/50"
                    [alt]="pet().owner.name"
                  />
                } @else {
                  <div
                    class="w-5 h-5 rounded-full bg-primary text-on-primary flex items-center justify-center text-[10px] font-bold border border-white/50"
                  >
                    {{ pet().owner.name.charAt(0) }}
                  </div>
                }
                <span class="text-[10px] opacity-80 truncate max-w-[60px]">
                  {{ pet().owner.name }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="p-5 pt-4 grow flex flex-col">
        <div class="flex flex-wrap gap-2 mb-3">
          <span
            class="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium border bg-(--mat-sys-secondary-container) text-(--mat-sys-on-secondary-container) border-(--mat-sys-outline-variant)"
          >
            {{ pet().breed || ('PET_CARD.UNKNOWN_BREED' | translate) }}
          </span>
          @if (pet().sex === 'MALE' || pet().sex === 'FEMALE') {
            <span
              class="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium border bg-(--mat-sys-surface-container-high) text-(--mat-sys-on-surface-container-high) border-(--mat-sys-outline-variant)"
            >
              {{ (pet().sex === 'MALE' ? 'PET_CARD.MALE' : 'PET_CARD.FEMALE') | translate }}
            </span>
          }
        </div>

        <div class="mb-4">
          <p class="line-clamp-2 transition-colors text-sm text-white/70">
            {{
              pet().aiDescription || pet().description || ('PET_CARD.NO_DESCRIPTION' | translate)
            }}
          </p>
        </div>

        <div class="mt-auto pt-2">
          <button
            mat-raised-button
            color="primary"
            (click)="$event.stopPropagation(); sightingClick.emit(pet())"
            class="w-full py-6! rounded-xl font-bold text-sm transition-transform active:scale-95 flex items-center justify-center gap-2 group/btn shadow-md hover:shadow-lg cursor-pointer"
          >
            <mat-icon>visibility</mat-icon>
            {{ 'PET_CARD.REPORT_SIGHTING' | translate }}
          </button>

          <div
            class="flex flex-wrap gap-1.5 mt-3 justify-center opacity-70 hover:opacity-100 transition-opacity"
          >
            @for (tag of pet().aiTags | slice: 0 : 3; track tag) {
              <span
                class="text-[10px] uppercase tracking-wide"
                style="color: var(--mat-sys-outline);"
              >
                #{{ tag }}
              </span>
            }
          </div>
        </div>
      </div>
    </article>
  `,
})
export class PetCard {
  public readonly pet = input.required<PetDto>();
  public readonly showReportButton = input(true);

  public readonly cardClick = output<PetDto>();
  public readonly sightingClick = output<PetDto>();
  public readonly reportClick = output<PetDto>();

  public readonly currentIndex = signal<number>(0);

  protected getStatusStyle(status: PetStatus): { [key: string]: string } {
    switch (status) {
      case 'MISSING':
        return {
          'background-color': 'var(--mat-sys-error)',
          color: 'var(--mat-sys-on-error)',
          border: '1px solid rgba(255,255,255,0.3)',
        };
      case 'FOUND':
        return {
          'background-color': 'var(--color-success)',
          color: 'var(--color-on-success)',
          border: '1px solid rgba(255,255,255,0.3)',
        };
      default:
        return { 'background-color': 'gray', color: 'white' };
    }
  }

  protected getTimeAgo(date: Date): string {
    const seconds = Math.floor((new Date().getTime() - new Date(date).getTime()) / 1000);
    if (seconds < 60) return Math.floor(seconds) + ' s';
    if (seconds < 3600) return Math.floor(seconds / 60) + ' min';
    if (seconds < 86400) return Math.floor(seconds / 3600) + ' h';

    return Math.floor(seconds / 86400) + ' d';
  }

  protected formatDistance(meters: number): string {
    if (meters < 1000) {
      return `${Math.round(meters)} m`;
    }
    return `${(meters / 1000).toFixed(1)} km`;
  }
}
