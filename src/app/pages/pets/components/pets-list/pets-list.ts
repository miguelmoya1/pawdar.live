import { Component, computed, input, output, signal } from '@angular/core';
import { MatButtonToggle, MatButtonToggleGroup } from '@angular/material/button-toggle';
import { TranslatePipe } from '@ngx-translate/core';
import { Info } from '../../../../components/impl/info/info';
import { PetEntity } from '../../../../features/pets';
import { PetCard } from '../pet-card/pet-card';

type Filter = 'all' | 'MISSING' | 'FOUND';

@Component({
  selector: 'app-pets-list',
  imports: [MatButtonToggleGroup, MatButtonToggle, PetCard, TranslatePipe, Info],
  host: { class: 'block w-full md:container md:mx-auto' },
  template: `
    <div class="flex items-center justify-center gap-2 top-0 z-10 backdrop-blur px-1 py-2">
      <mat-button-toggle-group [value]="filter()" (change)="onFilter($event.value)">
        <mat-button-toggle value="all">
          {{ 'PETS.FILTER.ALL' | translate }}
        </mat-button-toggle>
        <mat-button-toggle value="MISSING">
          {{ 'PETS.FILTER.MISSING' | translate }}
        </mat-button-toggle>
        <mat-button-toggle value="FOUND">
          {{ 'PETS.FILTER.FOUND' | translate }}
        </mat-button-toggle>
      </mat-button-toggle-group>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
      @for (pet of filteredPets(); track pet.uid) {
        <app-pet-card
          [pet]="pet"
          [showFound]="pet.owner.id !== currentUserId()"
          [showReport]="pet.owner.id !== currentUserId()"
          (click)="petClick.emit(pet.uid)"
          (onFound)="sighting.emit($event)"
          (onReport)="report.emit($event)"
        />
      }
    </div>

    @if (filteredPets().length === 0) {
      <div class="py-12">
        <app-info
          [label]="'PETS.EMPTY'"
          [description]="'PETS.EMPTY_DESCRIPTION'"
          imageUrl="imgs/happy.webp"
        />
      </div>
    }
  `,
})
export class PetsList {
  // Inputs
  public readonly pets = input<PetEntity[]>([]);
  public readonly currentUserId = input<string | null>(null);

  // Outputs
  public readonly petClick = output<string>();
  public readonly sighting = output<string>();
  public readonly report = output<string>();

  protected readonly filter = signal<Filter>('all');

  protected readonly filteredPets = computed<PetEntity[]>(() => {
    const pets = this.pets() ?? [];
    const f = this.filter();
    if (f === 'all') return pets;
    return pets.filter((p) => p.status === f);
  });

  protected onFilter(next: Filter) {
    this.filter.set(next);
  }
}
