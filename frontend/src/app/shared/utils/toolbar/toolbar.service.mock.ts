import { signal } from '@angular/core';
import { ToolbarService } from './toolbar.service.contract';

export const TOOLBAR_SERVICE_MOCK: ToolbarService = {
  title: signal(''),
  showBackButton: signal(false),
  showLandingNavLinks: signal(false),
  showBrand: signal(false),
  showLoginIcon: signal(false),
  showProfileIcon: signal(false),
  showAdminButton: signal(false),
  showNotificationsIcon: signal(false),
  showSettingsIcon: signal(false),
  reset: () => {
    /* no-op */
  },
};
