import { httpResource } from '@angular/common/http';
import { effect, inject, Injectable, InjectionToken, Resource } from '@angular/core';
import { UserDto } from '@pawdar/shared';
import { AUTH } from '../auth/auth';

interface CurrentUser {
  readonly current: Resource<UserDto | undefined>;
}

@Injectable()
class CurrentUserImpl implements CurrentUser {
  readonly #auth = inject(AUTH);

  readonly #current = httpResource<UserDto>(() =>
    this.#auth.isLoggedIn() ? '/users/me' : undefined,
  );

  public readonly current = this.#current.asReadonly();

  constructor() {
    effect(() => {
      console.log('CURRENT_USER', this.#current.hasValue() ? this.#current.value() : 'null');
    });

    effect(() => {
      console.log('IS_LOGGED_IN', this.#auth.isLoggedIn());
    });
  }
}

export const CURRENT_USER = new InjectionToken<CurrentUser>('CURRENT_USER', {
  providedIn: 'root',
  factory: () => new CurrentUserImpl(),
});
