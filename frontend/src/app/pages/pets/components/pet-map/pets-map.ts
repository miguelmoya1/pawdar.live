import { Component, computed, effect, inject, signal, viewChild } from '@angular/core';
import { GoogleMap, MapAdvancedMarker, MapInfoWindow } from '@angular/google-maps';
import { Router, RouterLink } from '@angular/router';
import { geohashForLocation } from 'geofire-common';
import { ALL_PETS_SERVICE, PETS_GEOHASH_OVERRIDE } from '../../../../features/pets';
import { PetEntity } from '../../../../features/pets/entities/pet.entity';
import { ANALYTICS_SERVICE, GEOLOCATION_SERVICE, TOOLBAR_SERVICE } from '../../../../services';
import { PetCard } from '../../components/pet-card/pet-card';
import { SearchHereBarComponent } from './components/search-here-bar/search-here-bar';

// TODO: send the data from parent and check te logic outside
@Component({
  selector: 'app-pets-map',
  imports: [
    GoogleMap,
    MapAdvancedMarker,
    MapInfoWindow,
    SearchHereBarComponent,
    PetCard,
    RouterLink,
  ],
  providers: [
    {
      provide: PETS_GEOHASH_OVERRIDE,
      useFactory: () => signal<string | undefined>(undefined),
    },
  ],
  host: {
    class: 'block h-full w-full flex flex-col relative',
  },
  template: `
    <app-search-here-bar class="z-10" (search)="searchHere()" />

    <google-map
      #map
      mapId="PET_MAP_ID"
      class="absolute inset-0"
      [height]="'100%'"
      [width]="'100%'"
      [center]="center()"
      [zoom]="zoom()"
      [options]="mapOptions()"
    >
      @if (petsResource.isLoading()) {
        <div class="absolute inset-0 flex items-center justify-center">
          <!-- <mat-spinner diameter="48" /> -->
        </div>
      }

      @if (drawMarkers() && petsResource.hasValue()) {
        @for (pet of petsResource.value(); track pet.uid) {
          @if (pet.location) {
            <map-advanced-marker
              #marker="mapAdvancedMarker"
              [position]="pet.latLng"
              [title]="pet.name"
              [content]="statusCircleContent(pet)"
              (mapClick)="onMarkerClick(marker, pet)"
            />
          }
        }
      }

      <map-info-window>
        @if (selectedPet(); as pet) {
          <app-pet-card
            class="cursor-pointer"
            [routerLink]="'/pets/' + pet.uid"
            [pet]="pet"
            [showFound]="false"
            [showReport]="false"
            [showBorder]="false"
            (click)="goToPetDetail(pet.uid)"
          />
        }
      </map-info-window>
    </google-map>
  `,
})
export class PetsMap {
  readonly mapComp = viewChild(GoogleMap);
  readonly mapInfo = viewChild(MapInfoWindow);

  readonly #toolbar = inject(TOOLBAR_SERVICE);
  readonly #analytics = inject(ANALYTICS_SERVICE);
  readonly #allPets = inject(ALL_PETS_SERVICE);
  readonly #override = inject(PETS_GEOHASH_OVERRIDE);
  readonly #geolocation = inject(GEOLOCATION_SERVICE);
  readonly #router = inject(Router);

  protected readonly petsResource = this.#allPets.petsResource;
  protected readonly drawMarkers = signal(true);

  protected readonly center = computed<google.maps.LatLngLiteral>(() => {
    if (!this.#geolocation.position.hasValue()) {
      return { lat: 38.3452, lng: -0.4818 };
    }

    return {
      lat: this.#geolocation.position.value().coords.latitude,
      lng: this.#geolocation.position.value().coords.longitude,
    };
  });

  protected readonly zoom = signal(12);
  protected readonly symbolPathCircle = signal<google.maps.SymbolPath>(
    globalThis.google?.maps?.SymbolPath?.CIRCLE ?? 0,
  );
  protected readonly selectedPet = signal<PetEntity | null>(null);

  protected readonly mapOptions = computed<google.maps.MapOptions>(() => ({
    disableDefaultUI: true,
    zoomControl: false,
    styles: [{ featureType: 'all', stylers: [{ visibility: 'off' }] }],
  }));

  protected statusCircleContent(pet: PetEntity) {
    // In SSR there is no document. Return a safe fallback to avoid DOM operations server-side.
    if (typeof document === 'undefined') {
      return null;
    }
    const color = PetEntity.statusHex(pet.status);
    const wrapper = document.createElement('div');
    // Prevent the inner SVG from capturing clicks so (mapClick) fires reliably
    wrapper.style.pointerEvents = 'none';

    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('width', '24');
    svg.setAttribute('height', '24');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('style', 'pointer-events:none');

    const circle = document.createElementNS(svgNS, 'circle');
    circle.setAttribute('cx', '12');
    circle.setAttribute('cy', '12');
    circle.setAttribute('r', '6');
    circle.setAttribute('fill', color);

    svg.appendChild(circle);
    wrapper.appendChild(svg);
    return wrapper;
  }

  constructor() {
    this.#toolbar.showBackButton.set(false);
    this.#analytics.screenView('pets_map');

    effect((cleanup) => {
      cleanup(() => {
        this.#override.set(undefined);
        this.#allPets.reload();
      });
    });
  }

  protected async goToPetDetail(uid: string) {
    this.#analytics.logEvent('pet_card_click', {
      pet_id: uid,
      source: 'pets_map',
    });
    await this.#router.navigate(['pets', uid]);
  }

  protected onMarkerClick(marker: MapAdvancedMarker, pet: PetEntity) {
    this.selectedPet.set(pet);

    this.mapInfo()?.open(marker);
  }

  protected searchHere() {
    const c = this.mapComp()?.getCenter();

    if (!c) {
      return;
    }

    const newHash = geohashForLocation([c.lat(), c.lng()]);
    this.#override.set(newHash);

    this.#allPets.reload();

    this.#analytics.logEvent('pets_search_here_all', { geohash: newHash });
  }

  // Force a map repaint after being hidden (e.g., switching tabs)
  public refresh() {
    this.drawMarkers.set(false);
    const map = this.mapComp()?.googleMap;
    if (!map) return;
    try {
      (globalThis as any)?.google?.maps?.event?.trigger(map, 'resize');
    } catch {}

    try {
      map.panBy(0, 0);
    } catch {}

    const c = map.getCenter();
    if (c) {
      map.setCenter({ lat: c.lat(), lng: c.lng() });
    }

    try {
      this.mapInfo()?.close();
    } catch {}

    setTimeout(() => this.drawMarkers.set(true), 300);
  }
}
