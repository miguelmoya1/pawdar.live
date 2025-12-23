import { API_ERROR_HANDLER, apiEndpoints } from '@/api';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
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
  readonly #errorHandler = inject(API_ERROR_HANDLER);

  public async create(createReportDto: CreateReportDto) {
    try {
      return await firstValueFrom(
        this.#httpClient.post<ReportDto>(apiEndpoints.reports.create, createReportDto),
      );
    } catch (error) {
      this.#errorHandler.handle(error as HttpErrorResponse);
      throw error;
    }
  }
}
