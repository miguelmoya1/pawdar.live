import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { TranslatePipe } from '@ngx-translate/core';
import { Pet, PetEntity } from '../../../../features/pets/entities/pet.entity';

@Component({
  selector: 'app-pet-status-chip',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [TranslatePipe, MatIcon],
  template: `
    @let s = status();
    <span
      [class]="
        PetEntity.statusBgClass(s) +
        ' inline-flex items-center rounded-full px-2 py-1 text-xs font-medium shadow leading-none'
      "
    >
      <mat-icon class="!text-xs !w-4 !h-4"> {{ computedIcon() }} </mat-icon>
      {{ computedLabel() | translate }}
    </span>
  `,
  host: {
    class: 'block',
  },
})
export class PetStatusChipComponent {
  public readonly status = input.required<Pet['status']>();
  // Optional overrides
  public readonly iconName = input<string | undefined>(undefined);
  public readonly labelKey = input<string | undefined>(undefined);

  protected readonly PetEntity = PetEntity;

  // Defaults if not provided
  computedIcon() {
    const override = this.iconName();
    if (override) return override;
    const s = this.status();
    if (s === 'missing') {
      return 'report';
    }
    if (s === 'found') {
      return 'pets';
    }
    if (s === 'safe') {
      return 'check_circle';
    }
    return 'info';
  }

  computedLabel() {
    const override = this.labelKey();
    if (override) return override;
    const s = this.status();
    if (s === 'missing') {
      return 'PET.STATUS.MISSING';
    }
    if (s === 'found') {
      return 'PET.STATUS.FOUND';
    }
    if (s === 'safe') {
      return 'PET.STATUS.SAFE';
    }
    return 'PET.STATUS.SAFE';
  }
}
