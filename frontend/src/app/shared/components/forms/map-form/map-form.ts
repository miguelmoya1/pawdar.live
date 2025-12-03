import { ChangeDetectionStrategy, Component, effect, input, model, signal } from '@angular/core';
import { FormValueControl } from '@angular/forms/signals';
import { GoogleMap, MapMarker } from '@angular/google-maps';

export interface MapFormValue {
  lat: number;
  lng: number;
}

@Component({
  selector: 'pawdar-map-form',
  host: {
    class: 'block',
    'data-testid': 'common-map-form',
  },
  imports: [GoogleMap, MapMarker],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <google-map
      [height]="height()"
      [width]="width()"
      [center]="center()"
      [zoom]="zoom()"
      (mapClick)="addMarker($event)"
      [options]="options()"
    >
      @if (markerPosition(); as position) {
        <map-marker [position]="position" data-testid="common-map-marker" />
      }
    </google-map>
  `,
})
export class MapForm implements FormValueControl<MapFormValue | null> {
  // FormValueControl implementation
  readonly value = model<MapFormValue | null>(null);
  readonly checked?: undefined;

  // Component inputs
  public readonly width = input('100%');
  public readonly height = input('100%');

  protected readonly options = signal<google.maps.MapOptions>({
    disableDefaultUI: true,
    zoomControl: false,
  });

  // default alicante
  public readonly center = model<MapFormValue>({
    lat: 38.3452,
    lng: -0.4818,
  });

  readonly markerPosition = signal<MapFormValue | null>(null);
  readonly zoom = signal(15);

  constructor() {
    // Sync value changes with markerPosition
    effect(() => {
      const val = this.value();

      this.markerPosition.set(val);

      if (val) {
        this.center.set(val);
      }
    });
  }

  protected addMarker(event: google.maps.MapMouseEvent) {
    if (!event.latLng) {
      return;
    }

    this.markerPosition.set({ lat: event.latLng.lat(), lng: event.latLng.lng() });
    this.value.set({ lat: event.latLng.lat(), lng: event.latLng.lng() });
    this.center.set({
      lat: event.latLng.lat(),
      lng: event.latLng.lng(),
    });
  }
}
