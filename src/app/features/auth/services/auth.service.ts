import { computed, inject, Injectable, resource, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { Auth, GoogleAuthProvider, signInWithPopup, signOut, user } from '@angular/fire/auth';
import { executeMutation, executeQuery } from '@angular/fire/data-connect';
import { getCurrentUserRef, upsertUserRef } from '@dataconnect/generated';
import type { User } from 'firebase/auth';
import { ANALYTICS_SERVICE } from '../../../services';
import { mapUserToEntity } from '../../users';
import { AuthService } from './auth.service.contract';

@Injectable()
export class AuthServiceImpl implements AuthService {
  readonly #auth = inject(Auth);
  readonly #isReady = signal(false);
  readonly #googleProvider = new GoogleAuthProvider();
  readonly #analytics = inject(ANALYTICS_SERVICE);

  readonly #userAuthResource = rxResource({
    stream: () => {
      return user(this.#auth);
    },
  });

  readonly #userResource = resource({
    params: () => ({
      userAuth: this.#userAuthResource.hasValue() ? this.#userAuthResource.value() : undefined,
    }),
    loader: async ({ params }) => {
      const userAuth = params.userAuth;

      if (!userAuth) {
        return undefined;
      }

      const { data } = await executeQuery(getCurrentUserRef());

      if (!data.user) {
        return undefined;
      }

      return mapUserToEntity(data.user, data.user.id, {
        photoURL: this.#auth.currentUser?.photoURL ?? null,
      });
    },
  });

  public readonly userResource = this.#userResource.asReadonly();
  readonly isReady = computed(() => {
    return (
      this.#isReady() && !this.#userAuthResource.isLoading() && !this.#userResource.isLoading()
    );
  });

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

      const userDoc = await this.#ensureUserDocument(firebaseUser);

      if (!userDoc) {
        return false;
      }

      this.#userResource.set(
        mapUserToEntity(userDoc, firebaseUser.uid, {
          photoURL: firebaseUser.photoURL ?? null,
        }),
      );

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
      this.#userResource.set(undefined);
      this.#analytics.authLogout();
      this.#analytics.setUserId(null);
    } catch (err) {
      // Still consider logout done, but surface issue for diagnostics
      console.error('[AuthService] Failed to clear local auth state after logout', err);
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

  async #ensureUserDocument(userAuth: User) {
    const { data } = await executeQuery(getCurrentUserRef());

    if (data.user) {
      return data.user;
    }

    const username = this.#resolveDisplayName(userAuth);
    const email = userAuth.email ?? '';

    await executeMutation(upsertUserRef({ email, username }));

    const { data: created } = await executeQuery(getCurrentUserRef());
    return created.user;
  }

  #resolveDisplayName(userAuth: User) {
    const displayName = userAuth.displayName?.trim();
    if (displayName) {
      return displayName;
    }

    const emailHandle = userAuth.email?.split('@')[0];
    if (emailHandle && emailHandle.length > 0) {
      return emailHandle;
    }

    return 'Pawdar User';
  }
}
