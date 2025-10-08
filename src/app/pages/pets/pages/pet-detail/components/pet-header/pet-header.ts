import { NgOptimizedImage } from '@angular/common';
import { Component, input, output } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import type { Pet } from '../../../../../../features/pets/entities/pet.entity';
import { PetStatusChipComponent } from '../../../../components/pet-status-chip/pet-status-chip';

@Component({
  selector: 'app-pet-header',
  imports: [NgOptimizedImage, TranslatePipe, PetStatusChipComponent],
  template: `
    <section class="text-center mb-8">
      <button
        type="button"
        (click)="openImage.emit()"
        class="group relative mx-auto block rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        aria-label="{{ 'PET_DETAIL.VIEW_IMAGE' | translate: { name: name() } }}"
      >
        <img
          width="160"
          height="160"
          priority
          class="w-32 h-32 sm:w-40 sm:h-40 object-cover rounded-full shadow-sm transition-transform group-hover:scale-[1.02]"
          [ngSrc]="imageUrl()"
          [alt]="'PET_DETAIL.PET_IMAGE_ALT' | translate: { name: name() }"
          onerror="this.onerror=null;this.src='https://placehold.co/200x200/e2e8f0/4a5568?text=Sin+Imagen';"
        />
      </button>

      <h1 class="text-3xl sm:text-4xl font-extrabold text-on-surface mt-4">
        {{ name() }}
      </h1>
      <div class="mt-3 flex items-center justify-center gap-3">
        <app-pet-status-chip [status]="status()" />
        <ng-content select="[header-actions]"></ng-content>
      </div>
    </section>
  `,
})
export class PetHeaderComponent {
  public readonly name = input.required<string>();
  public readonly imageUrl = input.required<string>();
  public readonly status = input.required<Pet['status']>();
  public readonly openImage = output<void>();
}
