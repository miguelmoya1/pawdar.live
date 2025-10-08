import { InjectionToken, Resource, Signal } from '@angular/core';
import { Position } from '@capacitor/geolocation';
import { GeolocationServiceImpl } from './geolocation.service';

export interface GeolocationService {
  readonly position: Resource<Position | undefined>;
  readonly geohash: Signal<string | undefined>;

  reload(): void;
}

export const GEOLOCATION_SERVICE = new InjectionToken<GeolocationService>(
  'GEOLOCATION_SERVICE',
  {
    providedIn: 'root',
    factory: () => new GeolocationServiceImpl(),
  },
);
