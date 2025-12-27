import { apiEndpoints } from '@/api';
import { AUTH } from '@/core/services';
import { httpResource } from '@angular/common/http';
import { inject, Injectable, InjectionToken, Resource } from '@angular/core';
import type { UserDto } from '@pawdar/shared';

export interface CurrentUser {
  readonly current: Resource<UserDto | undefined>;
  reload(): void;
}

@Injectable()
class CurrentUserImpl implements CurrentUser {
  readonly #auth = inject(AUTH);

  readonly #current = httpResource<UserDto>(() => {
    const isLoggedIn = this.#auth.isLoggedIn();
    const hasToken = !!this.#auth.idToken();
    return isLoggedIn && hasToken ? apiEndpoints.users.me : undefined;
  });

  public readonly current = this.#current.asReadonly();

  reload() {
    this.#current.reload();
  }
}

export const CURRENT_USER = new InjectionToken<CurrentUser>('CURRENT_USER', {
  providedIn: 'root',
  factory: () => new CurrentUserImpl(),
});
