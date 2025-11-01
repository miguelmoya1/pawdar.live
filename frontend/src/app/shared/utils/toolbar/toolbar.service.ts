import { Injectable, signal } from '@angular/core';
import { ToolbarService } from './toolbar.service.contract';

@Injectable({
  providedIn: 'root',
})
export class ToolbarServiceImpl implements ToolbarService {
  readonly #defaultTitle = '';

  public readonly title = signal(this.#defaultTitle);
  public readonly showBackButton = signal(false);
  public readonly showLandingNavLinks = signal(false);
  public readonly showBrand = signal(false);

  // Page-controlled toggles; toolbar component will combine with auth state
  public readonly showLoginIcon = signal(false);
  public readonly showProfileIcon = signal(false);
  public readonly showAdminButton = signal(false);
  public readonly showNotificationsIcon = signal(false);
  public readonly showSettingsIcon = signal(false);

  reset() {
    this.title.set(this.#defaultTitle);
    this.showBackButton.set(false);
    this.showLandingNavLinks.set(false);
    this.showBrand.set(false);
    this.showLoginIcon.set(false);
    this.showProfileIcon.set(false);
    this.showAdminButton.set(false);
    this.showNotificationsIcon.set(false);
    this.showSettingsIcon.set(false);
  }
}
