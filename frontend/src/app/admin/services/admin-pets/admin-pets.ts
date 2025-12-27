import { apiEndpoints } from '@/api';
import { buildPaginatedUrl } from '@/core/utils';
import { httpResource } from '@angular/common/http';
import { Injectable, InjectionToken, Resource, signal } from '@angular/core';
import { PaginatedResponse, PaginationQuery, PetDto } from '@pawdar/shared';

export interface AdminPets {
  readonly pets: Resource<PaginatedResponse<PetDto> | undefined>;
  setQuery(query: PaginationQuery): void;
  reload(): void;
}

@Injectable()
class AdminPetsImpl implements AdminPets {
  readonly #query = signal<PaginationQuery>({ page: 1, limit: 20 });

  readonly pets = httpResource<PaginatedResponse<PetDto>>(() =>
    buildPaginatedUrl(apiEndpoints.admin.pets, this.#query()),
  );

  setQuery(query: PaginationQuery) {
    this.#query.set(query);
  }

  reload() {
    this.pets.reload();
  }
}

export const ADMIN_PETS = new InjectionToken<AdminPets>('ADMIN_PETS', {
  providedIn: 'root',
  factory: () => new AdminPetsImpl(),
});
