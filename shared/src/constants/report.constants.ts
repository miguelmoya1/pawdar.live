import z from "zod";

export const ReportReasonSchema = z.enum([
  "spam",
  "inappropriate",
  "duplicate",
  "other",
]);
export type ReportReason = z.infer<typeof ReportReasonSchema>;
export const ReportReason = ReportReasonSchema.enum;
