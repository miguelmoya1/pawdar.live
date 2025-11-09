import { ANALYTICS_SERVICE } from '@/shared';
import { inject, Injectable, linkedSignal, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import {
  Auth as AuthFirebase,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  user,
} from '@angular/fire/auth';
import { Auth } from './auth.contract';

@Injectable()
export class AuthImpl implements Auth {
  readonly #auth = inject(AuthFirebase);
  readonly #isReady = signal(false);
  readonly #isLogged = linkedSignal({
    source: () => ({
      hasValue: this.#userAuthResource.hasValue(),
    }),
    computation: ({ hasValue }) => {
      return hasValue;
    },
  });
  readonly #googleProvider = new GoogleAuthProvider();
  readonly #analytics = inject(ANALYTICS_SERVICE);
  readonly #userAuthResource = rxResource({
    stream: () => {
      return user(this.#auth);
    },
  });

  public readonly isLogged = this.#isLogged.asReadonly();
  public readonly isReady = this.#isReady.asReadonly();

  constructor() {
    this.#initialize();
  }

  public async loginGoogle() {
    try {
      const credential = await signInWithPopup(this.#auth, this.#googleProvider);
      const firebaseUser = credential.user ?? this.#auth.currentUser;

      if (!firebaseUser) {
        return false;
      }

      this.#userAuthResource.set(firebaseUser);
      this.#analytics.setUserId(firebaseUser.uid);
      this.#analytics.authLogin('google');
      return true;
    } catch (error) {
      return false;
    }
  }

  public async logout() {
    await signOut(this.#auth);
    try {
      this.#userAuthResource.set(null);
      this.#analytics.authLogout();
      this.#analytics.setUserId(null);
    } catch (err) {
      // Still consider logout done, but surface issue for diagnostics
      console.error('[Auth] Failed to clear local auth state after logout', err);
    }
  }

  async #initialize() {
    this.#googleProvider.addScope('profile');
    this.#googleProvider.addScope('email');

    await this.#auth.authStateReady();

    try {
      this.#userAuthResource.set(this.#auth.currentUser);
      const uid = this.#auth.currentUser?.uid ?? null;

      // Ensure analytics user id stays in sync when already authenticated
      this.#analytics.setUserId(uid);
    } catch {}
    this.#isReady.set(true);
  }
}
