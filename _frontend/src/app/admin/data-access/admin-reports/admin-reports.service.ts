import { inject, Injectable, resource } from '@angular/core';
import { Functions, httpsCallable } from '@angular/fire/functions';
import { AdminReportsService, type AdminReportItem } from './admin-reports.service.contract';

@Injectable()
export class AdminReportsServiceImpl implements AdminReportsService {
  readonly #functions = inject(Functions);

  readonly #resource = resource({
    loader: async () => {
      // const { data } = await executeQuery(getPendingReportsRef());
      // TODO: implement mapping when API is ready
      // const items: AdminReportItem[] = data.reports.map((report) => {
      //   const parseDate = (val: unknown): Date => {
      //     if (val instanceof Date) return val;
      //     if (typeof val === 'string') return new Date(val);
      //     if (
      //       val &&
      //       typeof val === 'object' &&
      //       'toDate' in val &&
      //       typeof val.toDate === 'function'
      //     ) {
      //       return val.toDate();
      //     }
      //     return new Date(0);
      //   };
      //   return {
      //     id: report.id,
      //     petId: report.pet?.id ?? '',
      //     petName: report.pet?.name ?? 'Unknown',
      //     petOwnerId: report.pet?.owner?.id ?? 'unknown',
      //     reporterName: report.reporter?.username ?? 'Anonymous',
      //     reason: report.reason,
      //     message: report.message ?? undefined,
      //     createdAt: parseDate(report.createdAt),
      //     resolution: report.resolutionStatus
      //       ? {
      //           status: report.resolutionStatus as 'none' | 'dismissed' | 'removed',
      //           note: report.resolutionNote ?? undefined,
      //         }
      //       : undefined,
      //   };
      // });
      // items.sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime());
      // return items;
      return [];
    },
  });

  public readonly reportsResource = this.#resource.asReadonly();

  reload() {
    this.#resource.reload();
  }

  async resolveAsRemoved(item: AdminReportItem, note?: string) {
    // Call Cloud Function to resolve report and archive pet
    const onReportResolveRemove = httpsCallable<
      { reportId: string; petId: string; note?: string },
      { success: boolean }
    >(this.#functions, 'onReportResolveRemove');

    try {
      await onReportResolveRemove({
        reportId: item.id,
        petId: item.petId,
        note: note ?? undefined,
      });
      this.reload();
    } catch (error) {
      console.error('Failed to resolve report:', error);
      throw error;
    }
  }

  async dismiss(item: AdminReportItem) {
    // Call Cloud Function to dismiss report and decrement count
    const onReportDismiss = httpsCallable<
      { reportId: string; petId: string },
      { success: boolean }
    >(this.#functions, 'onReportDismiss');

    try {
      await onReportDismiss({
        reportId: item.id,
        petId: item.petId,
      });
      this.reload();
    } catch (error) {
      console.error('Failed to dismiss report:', error);
      throw error;
    }
  }
}
