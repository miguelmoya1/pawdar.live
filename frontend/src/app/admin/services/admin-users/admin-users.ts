import { apiEndpoints } from '@/api';
import { buildPaginatedUrl } from '@/core/utils';
import { httpResource } from '@angular/common/http';
import { Injectable, InjectionToken, Resource, signal } from '@angular/core';
import { PaginatedResponse, PaginationQuery, UserDto } from '@pawdar/shared';

export interface AdminUsers {
  readonly users: Resource<PaginatedResponse<UserDto> | undefined>;
  setQuery(query: PaginationQuery): void;
  reload(): void;
}

@Injectable()
class AdminUsersImpl implements AdminUsers {
  readonly #query = signal<PaginationQuery>({ page: 1, limit: 20 });

  readonly users = httpResource<PaginatedResponse<UserDto>>(() =>
    buildPaginatedUrl(apiEndpoints.admin.users, this.#query()),
  );

  setQuery(query: PaginationQuery) {
    this.#query.set(query);
  }

  reload() {
    this.users.reload();
  }
}

export const ADMIN_USERS = new InjectionToken<AdminUsers>('ADMIN_USERS', {
  providedIn: 'root',
  factory: () => new AdminUsersImpl(),
});
