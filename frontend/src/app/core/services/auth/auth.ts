import { computed, inject, Injectable, InjectionToken, Signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import {
  Auth as FirebaseAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  user,
} from '@angular/fire/auth';

export interface Auth {
  readonly isLoggedIn: Signal<boolean>;
  readonly isReady: Signal<boolean>;

  loginGoogle(): Promise<boolean>;
  logout(): Promise<void>;
}

@Injectable()
class AuthImpl implements Auth {
  readonly #auth = inject(FirebaseAuth);
  readonly #googleProvider = new GoogleAuthProvider();
  readonly #user$ = user(this.#auth);
  readonly #user = toSignal(this.#user$);
  public readonly isReady = computed(() => this.#user() !== undefined);
  public readonly isLoggedIn = computed(() => !!this.#user());

  constructor() {
    this.#initialize();
  }

  public async loginGoogle() {
    try {
      this.#googleProvider.addScope('profile');
      this.#googleProvider.addScope('email');

      const credential = await signInWithPopup(this.#auth, this.#googleProvider);
      return !!credential.user;
    } catch (error) {
      console.error('[Auth] Login failed', error);
      return false;
    }
  }

  public async logout() {
    try {
      await signOut(this.#auth);
    } catch (err) {
      console.error('[Auth] Logout failed', err);
    }
  }

  async #initialize() {
    await this.#auth.authStateReady();
  }
}

export const AUTH = new InjectionToken<Auth>('AUTH', {
  providedIn: 'root',
  factory: () => new AuthImpl(),
});
