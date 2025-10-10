import { Injectable, resource } from '@angular/core';
import { executeMutation, executeQuery } from '@angular/fire/data-connect';
import {
  dismissReportRef,
  getPendingReportsRef,
  resolveReportAsRemovedRef,
} from '@dataconnect/generated';
import { type AdminReportItem } from './admin-reports.service.contract';

@Injectable()
export class AdminReportsServiceImpl implements Pick<InstanceType<any>, never> {
  readonly #resource = resource({
    loader: async () => {
      const { data } = await executeQuery(getPendingReportsRef());

      const items: AdminReportItem[] = data.reports.map((report) => {
        const parseDate = (val: unknown): Date => {
          if (val instanceof Date) return val;
          if (typeof val === 'string') return new Date(val);
          if (
            val &&
            typeof val === 'object' &&
            'toDate' in val &&
            typeof val.toDate === 'function'
          ) {
            return val.toDate();
          }
          return new Date(0);
        };

        return {
          id: report.id,
          petId: report.pet?.id ?? '',
          petName: report.pet?.name ?? 'Unknown',
          petOwnerId: report.pet?.owner?.id ?? 'unknown',
          reporterName: report.reporter?.username ?? 'Anonymous',
          reason: report.reason,
          message: report.message ?? undefined,
          createdAt: parseDate(report.createdAt),
          resolution: report.resolutionStatus
            ? {
                status: report.resolutionStatus as 'none' | 'dismissed' | 'removed',
                note: report.resolutionNote ?? undefined,
              }
            : undefined,
        };
      });

      items.sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime());
      return items;
    },
  });

  public readonly reportsResource = this.#resource.asReadonly();

  reload() {
    this.#resource.reload();
  }

  async resolveAsRemoved(item: AdminReportItem, note?: string) {
    await executeMutation(resolveReportAsRemovedRef({ reportId: item.id, note: note ?? null }));
    this.reload();
  }

  async dismiss(item: AdminReportItem) {
    await executeMutation(dismissReportRef({ reportId: item.id }));
    this.reload();
  }
}
