import { Timestamp } from '@angular/fire/firestore';

export type ReportResolution = 'none' | 'dismissed' | 'removed';

export abstract class Report {
  declare public readonly uid: string;
  declare public readonly petId: string;

  declare public readonly reporterId: string;
  declare public readonly reporterName: string;
  declare public readonly reason: string;
  declare public readonly message?: string;
  declare public readonly createdAt: Timestamp;

  declare public readonly resolution?: {
    status: ReportResolution;
    note?: string;
  };

  protected constructor(report: Report) {
    this.uid = report.uid;
    this.petId = report.petId;

    this.reporterId = report.reporterId;
    this.reporterName = report.reporterName;
    this.reason = report.reason;
    this.message = report.message;
    this.createdAt = report.createdAt;
    this.resolution = report.resolution;
  }
}

export class ReportEntity extends Report {
  public static from(report: Report) {
    return new ReportEntity(report);
  }

  public isRemoved() {
    return this.resolution?.status === 'removed';
  }

  public isDismissed() {
    return this.resolution?.status === 'dismissed';
  }
}
