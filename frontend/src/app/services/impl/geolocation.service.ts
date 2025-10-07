import { computed, Injectable, resource } from '@angular/core';
import { Geolocation } from '@capacitor/geolocation';
import { geohashForLocation } from 'geofire-common';
import { GeolocationService } from './geolocation.service.contract';

@Injectable({ providedIn: 'root' })
export class GeolocationServiceImpl implements GeolocationService {
  readonly #position = resource({
    // Intentionally not pre-checking permissions to ensure the browser's prompt appears
    loader: async () => {
      try {
        return await Geolocation.getCurrentPosition();
      } catch (_) {
        const perms = await Geolocation.requestPermissions();
        if (perms.location === 'granted') {
          return await Geolocation.getCurrentPosition();
        }
        throw new Error('GEOLOCATION.PERMISSION_DENIED');
      }
    },
  });

  public readonly position = this.#position.asReadonly();

  public readonly geohash = computed(() => {
    const pos = this.#position.hasValue() && this.#position.value();
    if (!pos) return undefined;
    const { latitude, longitude } = pos.coords;
    return geohashForLocation([latitude, longitude]);
  });

  reload() {
    this.#position.reload();
  }
}
