import { API_ERROR_HANDLER, apiEndpoints } from '@/api';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable, InjectionToken } from '@angular/core';
import { ReportWithDetailsDto, UpdateReportResolutionDto } from '@pawdar/shared';
import { firstValueFrom } from 'rxjs';

export interface ResolveReport {
  getById(id: string): Promise<ReportWithDetailsDto>;
  resolve(id: string, dto: UpdateReportResolutionDto): Promise<ReportWithDetailsDto>;
}

@Injectable()
class ResolveReportImpl implements ResolveReport {
  readonly #http = inject(HttpClient);
  readonly #errorHandler = inject(API_ERROR_HANDLER);

  async getById(id: string) {
    try {
      return await firstValueFrom(
        this.#http.get<ReportWithDetailsDto>(apiEndpoints.admin.reportById(id)),
      );
    } catch (error) {
      this.#errorHandler.handle(error as HttpErrorResponse);
      throw error;
    }
  }

  async resolve(id: string, dto: UpdateReportResolutionDto) {
    try {
      return await firstValueFrom(
        this.#http.patch<ReportWithDetailsDto>(apiEndpoints.admin.resolveReport(id), dto),
      );
    } catch (error) {
      this.#errorHandler.handle(error as HttpErrorResponse);
      throw error;
    }
  }
}

export const RESOLVE_REPORT = new InjectionToken<ResolveReport>('RESOLVE_REPORT', {
  providedIn: 'root',
  factory: () => new ResolveReportImpl(),
});
