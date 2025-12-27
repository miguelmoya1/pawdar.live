import { apiEndpoints } from '@/api';
import { buildPaginatedUrl } from '@/core/utils';
import { httpResource } from '@angular/common/http';
import { Injectable, InjectionToken, Resource, signal } from '@angular/core';
import { PaginatedResponse, PaginationQuery, ReportWithDetailsDto } from '@pawdar/shared';

export interface AdminReports {
  readonly reports: Resource<PaginatedResponse<ReportWithDetailsDto> | undefined>;
  setQuery(query: PaginationQuery): void;
  reload(): void;
}

@Injectable()
class AdminReportsImpl implements AdminReports {
  readonly #query = signal<PaginationQuery>({ page: 1, limit: 20 });

  readonly reports = httpResource<PaginatedResponse<ReportWithDetailsDto>>(() =>
    buildPaginatedUrl(apiEndpoints.admin.reports, this.#query()),
  );

  setQuery(query: PaginationQuery) {
    this.#query.set(query);
  }

  reload() {
    this.reports.reload();
  }
}

export const ADMIN_REPORTS = new InjectionToken<AdminReports>('ADMIN_REPORTS', {
  providedIn: 'root',
  factory: () => new AdminReportsImpl(),
});
