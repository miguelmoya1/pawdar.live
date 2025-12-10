import { Component, computed, input } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { PetStatus } from '@pawdar/shared';

@Component({
  selector: 'pawdar-pet-status-chip',
  imports: [TranslatePipe],
  template: `
    <div
      class="px-3 py-1.5 text-xs text-center font-bold tracking-wider uppercase shadow-md rounded-full backdrop-blur-md transition-transform border border-white/30"
      [class]="statusClass()"
    >
      {{ 'PET_CARD.STATUS_' + status() | translate }}
    </div>
  `,
})
export class PetStatusChip {
  readonly status = input.required<PetStatus>();

  protected readonly statusClass = computed(() => {
    switch (this.status()) {
      case 'MISSING':
        return 'bg-error text-on-error';
      case 'FOUND':
        // Using tertiary as success often maps to primary or tertiary in some systems if success is not defined
        return 'bg-primary text-on-primary';
      default:
        // Fallback, though SAFE is often implicit.
        return 'bg-tertiary text-on-tertiary';
    }
  });

  public static readonly COLORS = {
    MISSING: 'error',
    FOUND: 'primary',
    SAFE: 'tertiary',
  } as const;

  public static readonly TEXT_CLASSES = {
    MISSING: 'text-error',
    FOUND: 'text-primary',
    SAFE: 'text-tertiary',
  } as const;
}
