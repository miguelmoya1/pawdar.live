import { API_ROUTES } from '@/shared';
import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { UpdateUserDto, UserDto } from '@pawdar/shared/dist/dtos/user.dto';
import { firstValueFrom } from 'rxjs/internal/firstValueFrom';
import { UserApi } from './user-api.contract';

@Injectable()
export class UserApiImpl implements UserApi {
  readonly #http = inject(HttpClient);

  public async update(data: UpdateUserDto) {
    return await firstValueFrom(this.#http.patch<UserDto>(API_ROUTES.USERS.ME, data));
  }
}
