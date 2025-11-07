import z, { ZodType } from "zod";
import {
  ReportReason,
  ReportReasonSchema,
} from "../constants/report.constants";

export type CreateReportDto = {
  petId: string;
  reason: ReportReason;
  message: string;
};

export const CreateReportDtoSchema = z.object({
  petId: z.string({ message: "PET_ID_REQUIRED" }),
  reason: ReportReasonSchema,
  message: z
    .string({ message: "MESSAGE_REQUIRED" })
    .min(10, { message: "MESSAGE_TOO_SHORT" })
    .max(500, { message: "MESSAGE_TOO_LONG" }),
}) satisfies ZodType<CreateReportDto>;

export type ReportResolutionStatus = "none" | "dismissed" | "removed";

export type ReportDto = CreateReportDto & {
  id: string;
  reporterId: string;
  createdAt: Date;
  resolutionStatus?: ReportResolutionStatus | null;
  resolutionNote?: string | null;
};

export const ReportDtoSchema = CreateReportDtoSchema.extend({
  id: z.string(),
  reporterId: z.string(),
  createdAt: z.date(),
  resolutionStatus: z
    .enum(["none", "dismissed", "removed"])
    .nullable()
    .optional(),
  resolutionNote: z.string().nullable().optional(),
}) satisfies ZodType<ReportDto>;
