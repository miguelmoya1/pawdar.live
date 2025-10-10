import { inject, Injectable } from '@angular/core';
import { executeMutation } from '@angular/fire/data-connect';
import { createReportRef } from '@dataconnect/generated';
import { AUTH_SERVICE } from '../../auth';
import { CreateReportDto } from '../dto/create-report.dto';
import { CreateReportService } from './create-report.service.contract';

@Injectable()
export class CreateReportServiceImpl implements CreateReportService {
  readonly #authService = inject(AUTH_SERVICE);

  async create(create: CreateReportDto) {
    const user = this.#authService.userResource.value();
    if (!user) {
      throw new Error('Must be signed in to create a report');
    }

    await executeMutation(
      createReportRef({
        petId: create.petId,
        reason: create.reason,
        message: create.message ?? null,
      }),
    );
  }
}
