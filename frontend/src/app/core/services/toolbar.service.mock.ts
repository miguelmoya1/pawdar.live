import { signal } from '@angular/core';
import { ToolbarService } from './toolbar.service.contract';

export const TOOLBAR_SERVICE_MOCK: ToolbarService = {
  title: signal(''),
  showBackButton: signal(false),
  reset: () => {
    /* no-op */
  },
};
