import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { GoogleMap, MapMarker } from '@angular/google-maps';

@Component({
  selector: 'pawdar-maps-view',
  imports: [GoogleMap, MapMarker],
  template: `
    <google-map [center]="center()" [zoom]="zoom()" [options]="options" width="100%" height="100%">
      @if (center()) {
        <map-marker [position]="center()" />
      }
    </google-map>
  `,
  host: {
    class: 'block h-[300px] w-full',
  },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MapsViewComponent {
  readonly coords = input.required<{ lat: number; lng: number } | undefined>();
  readonly zoom = input(15);

  readonly options: google.maps.MapOptions = {
    disableDefaultUI: true,
    clickableIcons: false,
  };

  readonly center = computed(() => {
    const coords = this.coords();
    if (!coords) {
      return { lat: 0, lng: 0 };
    }
    return coords;
  });
}
