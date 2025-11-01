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
//# sourceMappingURL=report.constants.d.ts.map