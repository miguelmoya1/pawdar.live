import { resource } from '@angular/core';
import { AdminReportsService, type AdminReportItem } from './admin-reports.service.contract';

export const ADMIN_REPORTS_SERVICE_MOCK: AdminReportsService = {
  reportsResource: resource({
    loader: async () => [] as AdminReportItem[],
  }).asReadonly(),
  reload: () => {
    /* no-op */
  },
  resolveAsRemoved: async () => {
    /* no-op */
  },
  dismiss: async () => {
    /* no-op */
  },
};
