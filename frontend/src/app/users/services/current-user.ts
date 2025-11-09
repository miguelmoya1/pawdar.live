import { AUTH } from '@/core/data-access';
import { API_ROUTES, mapUserToEntity } from '@/shared';
import { httpResource } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { CurrentUser } from './current-user.contract';

@Injectable({
  providedIn: 'root',
})
export class CurrentUserImpl implements CurrentUser {
  readonly #auth = inject(AUTH);

  readonly #current = httpResource(
    () => {
      if (!this.#auth.isLogged()) {
        return undefined;
      }

      return {
        url: API_ROUTES.USERS.ME,
      };
    },
    {
      parse: mapUserToEntity,
    },
  );

  public readonly current = this.#current.asReadonly();
}
