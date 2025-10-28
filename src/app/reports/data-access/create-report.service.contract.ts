import { InjectionToken } from '@angular/core';
import { CreateReportDto } from '@/shared/models/create-report.dto';
import { CreateReportServiceImpl } from './create-report.service';

export interface CreateReportService {
  readonly create: (create: CreateReportDto) => Promise<void>;
}

export const CREATE_REPORT_SERVICE = new InjectionToken<CreateReportService>(
  'CREATE_REPORT_SERVICE',
  {
    providedIn: 'root',
    factory: () => new CreateReportServiceImpl(),
  },
);
