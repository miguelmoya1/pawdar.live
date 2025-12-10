import { PetStatusChip } from '@/pets';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { GoogleMap, MapInfoWindow, MapMarker } from '@angular/google-maps';
import { MatButton } from '@angular/material/button';
import { PetDto } from '@pawdar/shared';

@Component({
  selector: 'pawdar-pets-map',
  imports: [GoogleMap, MapMarker, MapInfoWindow, MatButton, PetStatusChip],
  template: `
    <google-map
      [center]="center()"
      [zoom]="zoom()"
      [options]="options"
      width="100%"
      height="100%"
      (mapInitialized)="mapReady.set(true)"
    >
      @for (pet of petsWithLocation(); track pet.id) {
        <map-marker
          #marker="mapMarker"
          [position]="{ lat: pet.latitude!, lng: pet.longitude! }"
          [title]="pet.name"
          (mapClick)="openInfoWindow(marker, pet)"
        />
      }

      <map-info-window [options]="infoWindowOptions()">
        @if (selectedPet(); as pet) {
          <div class="flex flex-col gap-2 min-w-[200px] p-4 text-black">
            <div class="flex items-center gap-3">
              <img
                [src]="pet.imagesUrl[0]"
                class="w-12 h-12 rounded-full object-cover border border-gray-200"
                alt="Pet photo"
              />
              <div class="flex flex-col">
                <span class="text-sm text-gray-700">{{ pet.breed || 'Unknown breed' }}</span>
                <div class="mt-1 origin-left scale-90">
                  <pawdar-pet-status-chip [status]="pet.status" />
                </div>
              </div>
            </div>

            <button mat-flat-button (click)="petClick.emit(pet)">View Profile</button>
          </div>
        }
      </map-info-window>
    </google-map>
  `,
  styles: `
    ::ng-deep .gm-style-iw-ch {
      color: #000000 !important;
      font-weight: 500 !important;
      font-family: Roboto, sans-serif !important;
      font-size: 1.2rem !important;
    }
    ::ng-deep .gm-style-iw-chr > button > span {
      background-color: #000000 !important;
    }
    ::ng-deep .gm-style-iw-d {
      overflow: hidden !important;
      max-height: none !important;
    }
  `,
  host: {
    class:
      'block h-[calc(100vh-140px)] w-full -mx-4 w-[calc(100%+2rem)] sm:mx-0 sm:w-full sm:rounded-xl overflow-hidden shadow-sm',
  },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PetsMapComponent {
  readonly pets = input.required<PetDto[]>();
  readonly mapIndex = input(0);
  readonly petClick = output<PetDto>();

  readonly mapReady = signal(false);
  readonly selectedPet = signal<PetDto | null>(null);

  readonly options: google.maps.MapOptions = {
    disableDefaultUI: true,
    clickableIcons: false,
  };

  readonly map = viewChild(GoogleMap);
  readonly infoWindow = viewChild(MapInfoWindow);

  readonly petsWithLocation = computed(() =>
    this.pets().filter((pet) => pet.latitude && pet.longitude),
  );

  readonly infoWindowOptions = computed<google.maps.InfoWindowOptions>(() => {
    const pet = this.selectedPet();
    return {
      headerContent: pet ? pet.name : '',
    } as google.maps.InfoWindowOptions;
  });

  readonly center = computed(() => {
    const pets = this.petsWithLocation();
    if (pets.length === 0) {
      return { lat: 40.4168, lng: -3.7038 }; // Default to Madrid or user location if available
    }
    // Simple center calculation - average of all points
    const lat = pets.reduce((sum, pet) => sum + pet.latitude!, 0) / pets.length;
    const lng = pets.reduce((sum, pet) => sum + pet.longitude!, 0) / pets.length;
    return { lat, lng };
  });

  readonly zoom = computed(() => {
    return this.petsWithLocation().length > 0 ? 12 : 5;
  });

  constructor() {
    effect(() => {
      const map = this.map();
      const pets = this.petsWithLocation();
      const ready = this.mapReady();

      if (ready && map && pets.length > 0) {
        const bounds = new google.maps.LatLngBounds();
        pets.forEach((pet) => {
          bounds.extend({ lat: pet.latitude!, lng: pet.longitude! });
        });
        map.fitBounds(bounds);
      }
    });
  }

  openInfoWindow(marker: MapMarker, pet: PetDto) {
    this.selectedPet.set(pet);
    this.infoWindow()?.open(marker);
  }
}
