import { signal } from '@angular/core';
import { GeolocationService } from './geolocation.service.contract';

export const GEOLOCATION_SERVICE_MOCK: GeolocationService = {
  position: {
    error: signal(undefined),
    value: signal(undefined),
    isLoading: signal(false),
    status: signal('idle'),
    hasValue(this: any): this is never {
      return false;
    },
  },
  reload: () => {
    /* no-op */
  },
};
