import z from "zod";

export const ReportReasonSchema = z.enum([
  "spam",
  "inappropriate",
  "duplicate",
  "other",
]);
export type ReportReason = z.infer<typeof ReportReasonSchema>;
export const ReportReason = ReportReasonSchema.enum;

export const ReportResolutionStatusSchema = z.enum([
  "none",
  "dismissed",
  "removed",
]);

export type ReportResolutionStatus = z.infer<
  typeof ReportResolutionStatusSchema
>;
export const ReportResolutionStatus = ReportResolutionStatusSchema.enum;
