import z from "zod";
import { ReportReason } from "../constants/report.constants";
export type CreateReportDto = {
    petId: string;
    reason: ReportReason;
    message: string;
};
export declare const CreateReportDtoSchema: z.ZodObject<{
    petId: z.ZodString;
    reason: z.ZodEnum<{
        spam: "spam";
        inappropriate: "inappropriate";
        duplicate: "duplicate";
        other: "other";
    }>;
    message: z.ZodString;
}, z.core.$strip>;
export type ReportResolutionStatus = "none" | "dismissed" | "removed";
export type ReportDto = CreateReportDto & {
    id: string;
    reporterId: string;
    createdAt: Date;
    resolutionStatus?: ReportResolutionStatus | null;
    resolutionNote?: string | null;
};
export declare const ReportDtoSchema: z.ZodObject<{
    petId: z.ZodString;
    reason: z.ZodEnum<{
        spam: "spam";
        inappropriate: "inappropriate";
        duplicate: "duplicate";
        other: "other";
    }>;
    message: z.ZodString;
    id: z.ZodString;
    reporterId: z.ZodString;
    createdAt: z.ZodDate;
    resolutionStatus: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
        none: "none";
        dismissed: "dismissed";
        removed: "removed";
    }>>>;
    resolutionNote: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
//# sourceMappingURL=report.dto.d.ts.map