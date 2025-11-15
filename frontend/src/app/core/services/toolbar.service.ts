import { Injectable, signal } from '@angular/core';
import { ToolbarService } from './toolbar.service.contract';

@Injectable({
  providedIn: 'root',
})
export class ToolbarServiceImpl implements ToolbarService {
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
