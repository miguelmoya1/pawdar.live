import { InjectionToken, Resource } from '@angular/core';
import { Position } from '@capacitor/geolocation';
import { GeolocationServiceImpl } from './geolocation.service';

export interface GeolocationService {
  readonly position: Resource<Position | undefined>;

  reload(): void;
}

export const GEOLOCATION_SERVICE = new InjectionToken<GeolocationService>('GEOLOCATION_SERVICE', {
  providedIn: 'root',
  factory: () => new GeolocationServiceImpl(),
});
