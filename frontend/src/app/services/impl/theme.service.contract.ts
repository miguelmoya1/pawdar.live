import { InjectionToken, Signal } from '@angular/core';
import { ThemeServiceImpl } from './theme.service';

export type ThemePreference = 'light' | 'dark' | 'system';

export interface ThemeService {
  readonly preference: Signal<ThemePreference>;
  setPreference(pref: ThemePreference): void;
  // Initialize theme at app start (apply current preference to DOM, etc.)
  init(): void;
}

export const THEME_SERVICE = new InjectionToken<ThemeService>('THEME_SERVICE', {
  providedIn: 'root',
  factory: () => new ThemeServiceImpl(),
});
