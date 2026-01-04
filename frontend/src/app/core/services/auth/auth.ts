import { computed, inject, Injectable, InjectionToken, Signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import {
  Auth as FirebaseAuth,
  GoogleAuthProvider,
  idToken,
  signInWithPopup,
  signOut,
  user,
} from '@angular/fire/auth';

export interface Auth {
  readonly isLoggedIn: Signal<boolean>;
  readonly isAuthReady: Signal<boolean>;
  readonly idToken: Signal<string | null | undefined>;
  loginGoogle(): Promise<boolean>;
  logout(): Promise<void>;
  waitForAuthReady(): Promise<void>;
}

@Injectable()
class AuthImpl implements Auth {
  readonly #auth = inject(FirebaseAuth);
  readonly #googleProvider = new GoogleAuthProvider();
  readonly #user$ = user(this.#auth);
  readonly #idToken$ = idToken(this.#auth);
  readonly #user = toSignal(this.#user$);

  public readonly idToken = toSignal(this.#idToken$);
  public readonly isAuthReady = computed(() => this.#user() !== undefined);
  public readonly isLoggedIn = computed(() => !!this.#user());

  public async loginGoogle() {
    try {
      this.#googleProvider.addScope('profile');
      this.#googleProvider.addScope('email');

      const credential = await signInWithPopup(this.#auth, this.#googleProvider);

      if (credential.user) {
        await this.#waitForIdToken();
        return true;
      }

      return false;
    } catch (error) {
      console.error('[Auth] Login failed', error);
      return false;
    }
  }

  async #waitForIdToken(timeoutMs = 5000): Promise<void> {
    const startTime = Date.now();

    return new Promise((resolve, reject) => {
      const checkToken = () => {
        if (this.idToken()) {
          resolve();
          return;
        }

        if (Date.now() - startTime > timeoutMs) {
          reject(new Error('[Auth] Timeout waiting for idToken'));
          return;
        }

        setTimeout(checkToken, 50);
      };

      checkToken();
    });
  }

  public async logout() {
    try {
      await signOut(this.#auth);
    } catch (err) {
      console.error('[Auth] Logout failed', err);
    }
  }

  public async waitForAuthReady() {
    await this.#auth.authStateReady();
  }
}

export const AUTH = new InjectionToken<Auth>('AUTH', {
  providedIn: 'root',
  factory: () => new AuthImpl(),
});
