import { ReportResolutionStatus } from "../constants/report.constants";

export abstract class Report {
  readonly resolution?: {
    status: ReportResolutionStatus;
    note?: string;
  };
  readonly petId?: string;

  protected constructor(report: Report) {
    this.resolution = report.resolution;
    this.petId = report.petId;
  }
}

export class ReportEntity extends Report {
  public static create(report: Report) {
    return new ReportEntity(report);
  }
}
