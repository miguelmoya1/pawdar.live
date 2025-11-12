import z from "zod";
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
export declare const ReportDtoSchema: z.ZodObject<{
    id: z.ZodString;
    petId: z.ZodString;
    reason: z.ZodEnum<{
        spam: "spam";
        inappropriate: "inappropriate";
        duplicate: "duplicate";
        other: "other";
    }>;
    message: z.ZodString;
    reporterId: z.ZodString;
    createdAt: z.ZodDate;
    resolutionStatus: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
        none: "none";
        dismissed: "dismissed";
        removed: "removed";
    }>>>;
    resolutionNote: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
export declare const CreateReportDtoSchema: z.ZodObject<{
    message: z.ZodOptional<z.ZodString>;
    petId: z.ZodOptional<z.ZodString>;
    reason: z.ZodOptional<z.ZodEnum<{
        spam: "spam";
        inappropriate: "inappropriate";
        duplicate: "duplicate";
        other: "other";
    }>>;
}, z.core.$strip>;
//# sourceMappingURL=report.dto.d.ts.map