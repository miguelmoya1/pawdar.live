import { ReportReason, ReportResolutionStatus } from "../constants/report.constants";
export type ReportDto = {
    id: string;
    petId: string;
    reason: ReportReason;
    message: string;
    reporterId: string;
    createdAt: Date;
    resolutionStatus?: ReportResolutionStatus | null;
    resolutionNote?: string | null;
};
export type CreateReportDto = Partial<Pick<ReportDto, "petId" | "reason" | "message">>;
//# sourceMappingURL=report.dto.d.ts.map