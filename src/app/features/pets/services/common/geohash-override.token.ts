import { InjectionToken, WritableSignal } from '@angular/core';

// Optional geohash override for list/map consumers (e.g., map-based browsing)
export const PETS_GEOHASH_OVERRIDE = new InjectionToken<
  WritableSignal<string | undefined>
>('PETS_GEOHASH_OVERRIDE');
