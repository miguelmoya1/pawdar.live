import {
  ChangeDetectionStrategy,
  Component,
  forwardRef,
  input,
  model,
  signal,
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { GoogleMap, MapMarker } from '@angular/google-maps';

@Component({
  selector: 'app-map-form',
  host: { class: 'block' },
  imports: [GoogleMap, MapMarker],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => MapForm),
      multi: true,
    },
  ],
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
        <map-marker [position]="position" />
      }
    </google-map>
  `,
})
export class MapForm implements ControlValueAccessor {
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

  readonly #disabled = signal(false);
  readonly #currentValue = signal<google.maps.LatLng | null>(null);

  #onChange: (file: google.maps.LatLng | null) => void = () => {};
  #onTouched: () => void = () => {};
  readonly markerPosition = signal<google.maps.LatLng | null>(null);
  readonly zoom = signal(15);

  protected addMarker(event: google.maps.MapMouseEvent) {
    if (this.#disabled()) {
      return;
    }

    this.#onTouched();

    this.markerPosition.set(event.latLng);
    this.#currentValue.set(event.latLng);
    this.#onChange(event.latLng);

    if (event.latLng) {
      this.center.set({
        lat: event.latLng.lat(),
        lng: event.latLng.lng(),
      });
    }
  }

  writeValue(_obj: any) {
    this.#currentValue.set(_obj);
  }

  registerOnChange(_fn: any) {
    this.#onChange = _fn;
  }

  registerOnTouched(_fn: any) {
    this.#onTouched = _fn;
  }

  setDisabledState?(_isDisabled: boolean) {
    this.#disabled.set(_isDisabled);
  }
}
