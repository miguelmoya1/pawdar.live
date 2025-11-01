import z from "zod";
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
export type CreateReportDto = z.infer<typeof CreateReportDtoSchema>;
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
export type ReportDto = z.infer<typeof ReportDtoSchema>;
//# sourceMappingURL=report.dto.d.ts.map