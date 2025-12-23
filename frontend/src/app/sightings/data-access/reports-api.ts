import { apiEndpoints } from '@/core/constants';
import { HttpClient } from '@angular/common/http';
import { inject, Injectable, InjectionToken } from '@angular/core';
import { CreateReportDto, ReportDto } from '@pawdar/shared';
import { firstValueFrom } from 'rxjs';

interface ReportsApi {
  create(createReportDto: CreateReportDto): Promise<ReportDto>;
}

export const REPORTS_API = new InjectionToken<ReportsApi>('REPORTS_API', {
  providedIn: 'root',
  factory: () => new ReportsApiImpl(),
});

@Injectable()
class ReportsApiImpl implements ReportsApi {
  readonly #httpClient = inject(HttpClient);

  public async create(createReportDto: CreateReportDto) {
    return await firstValueFrom(
      this.#httpClient.post<ReportDto>(apiEndpoints.reports.create, createReportDto),
    );
  }
}
