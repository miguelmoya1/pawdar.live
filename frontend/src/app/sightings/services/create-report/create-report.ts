import { inject, Injectable, InjectionToken } from '@angular/core';
import { CreateReportDto, ReportDto } from '@pawdar/shared';
import { REPORTS_API } from '../../data-access/reports-api';

interface CreateReport {
  create(createReportDto: CreateReportDto): Promise<ReportDto>;
}

@Injectable()
class CreateReportImpl implements CreateReport {
  readonly #reportsApi = inject(REPORTS_API);

  public create(createReportDto: CreateReportDto) {
    return this.#reportsApi.create(createReportDto);
  }
}

export const CREATE_REPORT = new InjectionToken<CreateReport>('CREATE_REPORT', {
  providedIn: 'root',
  factory: () => new CreateReportImpl(),
});
