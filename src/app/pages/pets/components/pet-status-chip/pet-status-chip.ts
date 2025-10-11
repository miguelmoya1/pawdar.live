import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { TranslatePipe } from '@ngx-translate/core';
import { PetStatus } from '../../../../constants/pet_type';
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
      <mat-icon class="!text-xs !w-4 !h-4"> {{ icon() }} </mat-icon>
      {{ label() | translate }}
    </span>
  `,
  host: {
    class: 'block',
  },
})
export class PetStatusChipComponent {
  public readonly status = input.required<Pet['status']>();

  protected readonly PetEntity = PetEntity;

  protected readonly icon = computed(() => {
    const s = this.status();

    if (s === PetStatus.MISSING) {
      return 'report';
    }
    if (s === PetStatus.FOUND) {
      return 'pets';
    }
    if (s === PetStatus.SAFE) {
      return 'check_circle';
    }
    return 'info';
  });

  protected readonly label = computed(() => {
    const s = this.status();

    if (s === PetStatus.MISSING) {
      return 'PET.STATUS.MISSING';
    }
    if (s === PetStatus.FOUND) {
      return 'PET.STATUS.FOUND';
    }
    if (s === PetStatus.SAFE) {
      return 'PET.STATUS.SAFE';
    }
    return 'PET.STATUS.SAFE';
  });
}
