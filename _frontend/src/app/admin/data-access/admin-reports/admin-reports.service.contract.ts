import { InjectionToken, Resource } from '@angular/core';

export type AdminReportItem = {
  id: string;
  petId: string;
  petName: string;
  petOwnerId: string;
  reporterName: string;
  reason: string;
  message?: string;
  createdAt: Date;
  resolution?: { status: 'none' | 'dismissed' | 'removed'; note?: string };
};

export interface AdminReportsService {
  readonly reportsResource: Resource<AdminReportItem[] | undefined>;
  reload(): void;
  resolveAsRemoved(item: AdminReportItem, note?: string): Promise<void>;
  dismiss(item: AdminReportItem): Promise<void>;
}

import { AdminReportsServiceImpl } from './admin-reports.service';

export const ADMIN_REPORTS_SERVICE = new InjectionToken<AdminReportsService>(
  'ADMIN_REPORTS_SERVICE',
  {
    providedIn: 'root',
    factory: () => new AdminReportsServiceImpl(),
  },
);
