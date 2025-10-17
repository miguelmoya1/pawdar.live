import { ChangeDetectionStrategy, Component, effect, input, model, signal } from '@angular/core';
import { FormValueControl } from '@angular/forms/signals';
import { GoogleMap, MapMarker } from '@angular/google-maps';
import { TEST_IDS } from '../../../constants/test-ids';

@Component({
  selector: 'app-map-form',
  host: { 
    class: 'block',
    '[attr.data-testid]': 'TEST_IDS.common.mapForm',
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
        <map-marker [position]="position" [attr.data-testid]="TEST_IDS.common.mapMarker" />
      }
    </google-map>
  `,
})
export class MapForm implements FormValueControl<google.maps.LatLng | null> {
  protected readonly TEST_IDS = TEST_IDS;
  // FormValueControl implementation
  readonly value = model<google.maps.LatLng | null>(null);
  readonly checked?: undefined;

  // Component inputs
  public readonly width = input('100%');
  public readonly height = input('100%');

  protected readonly options = signal<google.maps.MapOptions>({
    disableDefaultUI: true,
    zoomControl: false,
  });

  // default alicante
  public readonly center = model<google.maps.LatLngLiteral>({
    lat: 38.3452,
    lng: -0.4818,
  });

  readonly markerPosition = signal<google.maps.LatLng | null>(null);
  readonly zoom = signal(15);

  constructor() {
    // Sync value changes with markerPosition
    effect(() => {
      const val = this.value();

      this.markerPosition.set(val);

      if (val) {
        this.center.set({
          lat: val.lat(),
          lng: val.lng(),
        });
      }
    });
  }

  protected addMarker(event: google.maps.MapMouseEvent) {
    this.markerPosition.set(event.latLng);
    this.value.set(event.latLng);

    if (event.latLng) {
      this.center.set({
        lat: event.latLng.lat(),
        lng: event.latLng.lng(),
      });
    }
  }
}
