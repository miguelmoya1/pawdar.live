import { Injectable, InjectionToken, Resource, resource } from '@angular/core';
import { Geolocation, Position } from '@capacitor/geolocation';

export interface GeolocationService {
  readonly position: Resource<Position | undefined>;
}

@Injectable()
export class GeolocationServiceImpl implements GeolocationService {
  public readonly position = resource({
    loader: async () => {
      // Check if code is running in browser context
      if (typeof window === 'undefined' || !navigator.permissions) {
        return undefined;
      }

      try {
        const status = await Geolocation.checkPermissions();

        if (status.location !== 'granted') {
          const request = await Geolocation.requestPermissions();
          if (request.location !== 'granted') {
            return undefined;
          }
        }

        return await Geolocation.getCurrentPosition();
      } catch (error) {
        console.error('Error getting location', error);
        return undefined;
      }
    },
  });
}

export const GEOLOCATION_SERVICE = new InjectionToken<GeolocationService>('GEOLOCATION_SERVICE', {
  providedIn: 'root',
  factory: () => new GeolocationServiceImpl(),
});
