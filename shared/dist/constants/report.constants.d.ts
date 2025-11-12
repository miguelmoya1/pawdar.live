import z from "zod";
export declare const ReportReasonSchema: z.ZodEnum<{
    spam: "spam";
    inappropriate: "inappropriate";
    duplicate: "duplicate";
    other: "other";
}>;
export type ReportReason = z.infer<typeof ReportReasonSchema>;
export declare const ReportReason: {
    spam: "spam";
    inappropriate: "inappropriate";
    duplicate: "duplicate";
    other: "other";
};
export declare const ReportResolutionStatusSchema: z.ZodEnum<{
    none: "none";
    dismissed: "dismissed";
    removed: "removed";
}>;
export type ReportResolutionStatus = z.infer<typeof ReportResolutionStatusSchema>;
export declare const ReportResolutionStatus: {
    none: "none";
    dismissed: "dismissed";
    removed: "removed";
};
//# sourceMappingURL=report.constants.d.ts.map