import { API_ERROR_HANDLER, apiEndpoints } from '@/api';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable, InjectionToken } from '@angular/core';
import type { UserDto } from '@pawdar/shared';
import { firstValueFrom } from 'rxjs';

export interface UpdateUser {
  update(userId: string, data: Partial<UserDto>): Promise<void>;
}

@Injectable()
class UpdateUserImpl implements UpdateUser {
  readonly #http = inject(HttpClient);
  readonly #errorHandler = inject(API_ERROR_HANDLER);

  async update(userId: string, data: Partial<UserDto>) {
    try {
      await firstValueFrom(this.#http.patch(apiEndpoints.users.update(userId), data));
    } catch (error) {
      this.#errorHandler.handle(error as HttpErrorResponse);
      throw error;
    }
  }
}

export const UPDATE_USER = new InjectionToken<UpdateUser>('UPDATE_USER', {
  providedIn: 'root',
  factory: () => new UpdateUserImpl(),
});
