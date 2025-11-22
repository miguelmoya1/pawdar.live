import { signal } from '@angular/core';
import { ToolbarService } from './toolbar.service';

export const TOOLBAR_SERVICE_MOCK: ToolbarService = {
  title: signal(''),
  showBackButton: signal(false),
  showExtraButton: signal(false),
  backNavigation: signal<unknown[] | undefined>(undefined),
  reset: () => {
    /* no-op */
  },
};
