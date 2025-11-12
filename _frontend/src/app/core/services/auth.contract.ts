import { InjectionToken, Signal } from '@angular/core';
import { AuthImpl } from './auth';

export interface Auth {
  readonly isLogged: Signal<boolean>;
  readonly isReady: Signal<boolean>;

  loginGoogle(): Promise<boolean>;
  logout(): Promise<void>;
}

export const AUTH = new InjectionToken<Auth>('AUTH', {
  providedIn: 'root',
  factory: () => new AuthImpl(),
});
