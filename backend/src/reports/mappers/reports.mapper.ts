import { Injectable } from '@nestjs/common';
import type { ReportDto } from '@pawdar/shared';
import { Report } from '../../core/database/schema';

type ReportParam = Report & {
  reporter: { id: string; name: string };
};

@Injectable()
export class ReportsMapper {
  public toDto(report: ReportParam) {
    return {
      id: report.id,
      petId: report.petId,
      reason: report.reason,
      message: report.message,
      reporterId: report.reporterId,
      createdAt: report.createdAt,
      resolutionStatus: report.resolutionStatus,
      resolutionNote: report.resolutionNote,
    } satisfies ReportDto;
  }

  public toDtoList(reports: ReportParam[]) {
    return reports.map((report) => this.toDto(report));
  }
}
