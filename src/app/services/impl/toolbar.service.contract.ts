import { InjectionToken, WritableSignal } from '@angular/core';
import { ToolbarServiceImpl } from './toolbar.service';

export interface ToolbarService {
  readonly title: WritableSignal<string>;
  readonly showBackButton: WritableSignal<boolean>;
  readonly showLandingNavLinks: WritableSignal<boolean>;
  readonly showBrand: WritableSignal<boolean>;

  // Page-controlled toggles; component combines with auth state
  readonly showLoginIcon: WritableSignal<boolean>;
  readonly showProfileIcon: WritableSignal<boolean>;
  readonly showAdminButton: WritableSignal<boolean>;
  readonly showNotificationsIcon: WritableSignal<boolean>;
  readonly showSettingsIcon: WritableSignal<boolean>;

  reset(): void;
}

export const TOOLBAR_SERVICE = new InjectionToken<ToolbarService>('TOOLBAR_SERVICE', {
  providedIn: 'root',
  factory: () => new ToolbarServiceImpl(),
});
