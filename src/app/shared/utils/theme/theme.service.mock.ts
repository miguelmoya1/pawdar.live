import { signal } from '@angular/core';
import { ThemeService } from './theme.service.contract';

export const THEME_SERVICE_MOCK: ThemeService = {
  preference: signal('system'),
  init: () => {
    /* no-op */
  },
  setPreference: () => {
    /* no-op */
  },
};
