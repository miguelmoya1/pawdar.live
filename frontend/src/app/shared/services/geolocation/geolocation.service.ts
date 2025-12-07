import { Injectable, resource } from '@angular/core';
import { Geolocation } from '@capacitor/geolocation';
import { GeolocationService } from './geolocation.service.contract';

@Injectable()
export class GeolocationServiceImpl implements GeolocationService {
  readonly #position = resource({
    // Intentionally not pre-checking permissions to ensure the browser's prompt appears
    loader: async () => {
      try {
        const { location } = await Geolocation.checkPermissions();

        if (location === 'granted') {
          return await Geolocation.getCurrentPosition();
        } else if (location === 'denied') {
          throw new Error('GEOLOCATION.PERMISSION_DENIED');
        } else {
          const perms = await Geolocation.requestPermissions();

          if (perms.location === 'granted') {
            return await Geolocation.getCurrentPosition();
          }

          throw new Error('GEOLOCATION.PERMISSION_DENIED');
        }
      } catch (error: any) {
        if (error?.message === 'Permissions API not available in this browser') {
          return await Geolocation.getCurrentPosition();
        }
        throw error;
      }
    },
  });

  public readonly position = this.#position.asReadonly();

  reload() {
    this.#position.reload();
  }
}
