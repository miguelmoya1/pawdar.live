import { InjectionToken } from '@angular/core';
import { UpdateUserDto, UserDto } from '@pawdar/shared';
import { UserApiImpl } from './user-api';

export interface UserApi {
  update(data: UpdateUserDto): Promise<UserDto>;
}

export const USER_API = new InjectionToken<UserApi>('USER_API', {
  providedIn: 'root',
  factory: () => new UserApiImpl(),
});
