import { inject, Injectable } from '@angular/core';
import { executeMutation } from '@angular/fire/data-connect';
import { Functions, httpsCallable } from '@angular/fire/functions';
import { createReportRef } from '@dataconnect/generated';
import { AUTH_SERVICE } from '../../auth';
import { CreateReportDto } from '../dto/create-report.dto';
import { CreateReportService } from './create-report.service.contract';

@Injectable()
export class CreateReportServiceImpl implements CreateReportService {
  readonly #authService = inject(AUTH_SERVICE);
  readonly #functions = inject(Functions);

  async create(create: CreateReportDto) {
    const user = this.#authService.userResource.value();
    if (!user) {
      throw new Error('Must be signed in to create a report');
    }

    // Create report in Data Connect
    const result = await executeMutation(
      createReportRef({
        petId: create.petId,
        reason: create.reason,
        message: create.message ?? null,
      }),
    );

    // Trigger quarantine check function (fire and forget - don't block UI)
    const reportId = result.data.report_insert.id;
    const onReportCreated = httpsCallable<
      { petId: string; reportId: string },
      { success: boolean }
    >(this.#functions, 'onReportCreated');

    onReportCreated({ petId: create.petId, reportId }).catch((error) =>
      console.error('Failed to check pet quarantine:', error),
    );
  }
}
