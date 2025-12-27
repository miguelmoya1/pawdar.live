import { API_ERROR_HANDLER, apiEndpoints } from '@/api';
import { HttpClient, HttpErrorResponse, httpResource } from '@angular/common/http';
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
  readonly #errorHandler = inject(API_ERROR_HANDLER);

  readonly #current = httpResource<UserDto>(() => {
    // Wait for both auth state AND token to be ready to avoid race conditions
    const isLoggedIn = this.#auth.isLoggedIn();
    const hasToken = !!this.#auth.idToken();
    return isLoggedIn && hasToken ? apiEndpoints.users.me : undefined;
  });

  public readonly current = this.#current.asReadonly();

  async update(data: Partial<UserDto>) {
    try {
      await firstValueFrom(this.#http.patch(apiEndpoints.users.me, data));
      this.#current.reload();
    } catch (error) {
      this.#errorHandler.handle(error as HttpErrorResponse);
      throw error;
    }
  }
}

export const CURRENT_USER = new InjectionToken<CurrentUser>('CURRENT_USER', {
  providedIn: 'root',
  factory: () => new CurrentUserImpl(),
});
