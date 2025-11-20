import { Injectable, InjectionToken, signal, WritableSignal } from '@angular/core';
interface ToolbarService {
  readonly title: WritableSignal<string>;
  readonly showBackButton: WritableSignal<boolean>;
  readonly showExtraButton: WritableSignal<boolean>;

  reset(): void;
}

export const TOOLBAR_SERVICE = new InjectionToken<ToolbarService>('TOOLBAR_SERVICE', {
  providedIn: 'root',
  factory: () => new ToolbarServiceImpl(),
});

@Injectable()
class ToolbarServiceImpl implements ToolbarService {
  readonly #defaultTitle = 'pawdar.live';

  public readonly title = signal(this.#defaultTitle);
  public readonly showBackButton = signal(false);
  public readonly showExtraButton = signal(false);

  reset() {
    this.title.set(this.#defaultTitle);
    this.showBackButton.set(false);
    this.showExtraButton.set(false);
  }
}
