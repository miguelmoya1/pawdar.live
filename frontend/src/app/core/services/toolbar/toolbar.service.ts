import { Injectable, InjectionToken, signal, WritableSignal } from '@angular/core';

export interface ToolbarService {
  readonly title: WritableSignal<string>;
  readonly showBackButton: WritableSignal<boolean>;
  readonly showProfileButton: WritableSignal<boolean>;
  readonly showNotificationButton: WritableSignal<boolean>;
  readonly showAdminButton: WritableSignal<boolean>;
  readonly backNavigation: WritableSignal<unknown[] | undefined>;

  reset(): void;
}

export const TOOLBAR_SERVICE = new InjectionToken<ToolbarService>('TOOLBAR_SERVICE', {
  providedIn: 'root',
  factory: () => new ToolbarServiceImpl(),
});

@Injectable()
export class ToolbarServiceImpl implements ToolbarService {
  readonly #defaultTitle = 'pawdar.live';

  public readonly title = signal(this.#defaultTitle);
  public readonly showBackButton = signal(false);
  public readonly showProfileButton = signal(false);
  public readonly showNotificationButton = signal(false);
  public readonly showAdminButton = signal(false);
  public readonly backNavigation = signal<unknown[] | undefined>(undefined);

  public reset() {
    this.title.set(this.#defaultTitle);
    this.showBackButton.set(false);
    this.showProfileButton.set(false);
    this.showNotificationButton.set(false);
    this.showAdminButton.set(false);
    this.backNavigation.set(undefined);
  }
}
