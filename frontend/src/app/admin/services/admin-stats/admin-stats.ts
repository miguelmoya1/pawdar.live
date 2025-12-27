import { apiEndpoints } from '@/api';
import { httpResource } from '@angular/common/http';
import { Injectable, InjectionToken, Resource } from '@angular/core';
import { AdminStatsDto } from '@pawdar/shared';

export interface AdminStats {
  readonly stats: Resource<AdminStatsDto | undefined>;
  reload(): void;
}

@Injectable()
class AdminStatsImpl implements AdminStats {
  readonly stats = httpResource<AdminStatsDto>(() => apiEndpoints.admin.stats);

  reload() {
    this.stats.reload();
  }
}

export const ADMIN_STATS = new InjectionToken<AdminStats>('ADMIN_STATS', {
  providedIn: 'root',
  factory: () => new AdminStatsImpl(),
});
