import { API_ENDPOINTS } from '@/core/constants';
import { HttpClient, httpResource } from '@angular/common/http';
import { inject, Injectable, InjectionToken, Resource } from '@angular/core';
import { UserDto } from '@pawdar/shared';
import { firstValueFrom } from 'rxjs';
import { AUTH } from '../auth/auth';

interface CurrentUser {
  readonly current: Resource<UserDto | undefined>;
  update(data: Partial<UserDto>): Promise<void>;
}

@Injectable()
class CurrentUserImpl implements CurrentUser {
  readonly #auth = inject(AUTH);
  readonly #http = inject(HttpClient);

  readonly #current = httpResource<UserDto>(() =>
    this.#auth.isLoggedIn() ? API_ENDPOINTS.USERS.ME : undefined,
  );

  public readonly current = this.#current.asReadonly();

  async update(data: Partial<UserDto>) {
    await firstValueFrom(this.#http.patch(API_ENDPOINTS.USERS.UPDATE, data));
    this.#current.reload();
  }
}

export const CURRENT_USER = new InjectionToken<CurrentUser>('CURRENT_USER', {
  providedIn: 'root',
  factory: () => new CurrentUserImpl(),
});
