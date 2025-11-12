import { Injectable } from '@angular/core';
import type { CreateReportDto } from '@pawdar/shared';
import { CreateReportService } from './create-report.service.contract';

@Injectable()
export class CreateReportServiceImpl implements CreateReportService {
  async create(create: CreateReportDto) {
    // TODO: Use API
    // const result = await executeMutation(
    //   createReportRef({
    //     petId: create.petId,
    //     reason: create.reason,
    //     message: create.message ?? null,
    //   }),
    // );
    // Trigger quarantine check function (fire and forget - don't block UI)
    // const reportId = result.data.report_insert.id;
    // const onReportCreated = httpsCallable<
    //   { petId: string; reportId: string },
    //   { success: boolean }
    // >(this.#functions, 'onReportCreated');
    // onReportCreated({ petId: create.petId, reportId }).catch((error) =>
    //   console.error('Failed to check pet quarantine:', error),
    // );
  }
}
