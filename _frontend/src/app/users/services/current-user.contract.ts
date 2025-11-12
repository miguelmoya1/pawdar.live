import { UserEntity } from '@/shared';
import { InjectionToken, Resource } from '@angular/core';
import { CurrentUserImpl } from './current-user';

export interface CurrentUser {
  readonly current: Resource<UserEntity | undefined>;
}

export const CURRENT_USER = new InjectionToken<CurrentUser>('CURRENT_USER', {
  providedIn: 'root',
  factory: () => new CurrentUserImpl(),
});
