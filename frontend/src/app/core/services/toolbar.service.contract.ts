import { InjectionToken, WritableSignal } from '@angular/core';
import { ToolbarServiceImpl } from './toolbar.service';

export interface ToolbarService {
  readonly title: WritableSignal<string>;
  readonly showBackButton: WritableSignal<boolean>;
  readonly showExtraButton: WritableSignal<boolean>;

  reset(): void;
}

export const TOOLBAR_SERVICE = new InjectionToken<ToolbarService>('TOOLBAR_SERVICE', {
  providedIn: 'root',
  factory: () => new ToolbarServiceImpl(),
});
