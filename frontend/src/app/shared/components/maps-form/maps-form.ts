import { ChangeDetectionStrategy, Component, computed, input, model } from '@angular/core';
import { FormValueControl } from '@angular/forms/signals';
import { GoogleMap, MapMarker } from '@angular/google-maps';

@Component({
  selector: 'pawdar-maps-form',
  imports: [GoogleMap, MapMarker],
  template: `
    <google-map
      [center]="center()"
      [zoom]="zoom()"
      [options]="options"
      width="100%"
      height="100%"
      (mapClick)="onMapClick($event)"
    >
      @if (value()) {
        <map-marker [position]="value()!" />
      }
    </google-map>
  `,
  host: {
    class: 'block h-[300px] w-full',
  },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MapsFormComponent implements FormValueControl<{ lat: number; lng: number } | null> {
  readonly zoom = input(15);
  readonly value = model<{ lat: number; lng: number } | null>(null);

  readonly options: google.maps.MapOptions = {
    disableDefaultUI: true,
    clickableIcons: false,
  };

  readonly disabled = input(false);
  readonly touched = model(false);

  readonly center = computed(() => {
    const val = this.value();
    if (val) {
      return val;
    }
    return { lat: 40.416775, lng: -3.70379 };
  });

  protected onMapClick(event: google.maps.MapMouseEvent) {
    if (this.disabled()) {
      return;
    }
    if (event.latLng) {
      const lat = event.latLng.lat();
      const lng = event.latLng.lng();
      const newValue = { lat, lng };
      this.value.set(newValue);
      this.touched.set(true);
    }
  }
}
