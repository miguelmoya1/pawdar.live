import { InjectionToken } from '@angular/core';
import { AdsenseServiceImpl } from './adsense.service';

export interface AdsenseService {
  init: () => void;
}

export const ADSENSE_SERVICE = new InjectionToken<AdsenseService>(
  'ADSENSE_SERVICE',
  {
    providedIn: 'root',
    factory: () => new AdsenseServiceImpl(),
  },
);
