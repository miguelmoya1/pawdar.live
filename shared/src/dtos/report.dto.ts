import z from "zod";
import { ReportReasonSchema } from "../constants/report.constants";

export const CreateReportDtoSchema = z.object({
  petId: z.string({ message: "PET_ID_REQUIRED" }),
  reason: ReportReasonSchema,
  message: z
    .string({ message: "MESSAGE_REQUIRED" })
    .min(10, { message: "MESSAGE_TOO_SHORT" })
    .max(500, { message: "MESSAGE_TOO_LONG" }),
});

export type CreateReportDto = z.infer<typeof CreateReportDtoSchema>;

export const ReportDtoSchema = CreateReportDtoSchema.extend({
  id: z.string(),
  reporterId: z.string(),
  createdAt: z.date(),
  resolutionStatus: z
    .enum(["none", "dismissed", "removed"])
    .nullable()
    .optional(),
  resolutionNote: z.string().nullable().optional(),
});

export type ReportDto = z.infer<typeof ReportDtoSchema>;
