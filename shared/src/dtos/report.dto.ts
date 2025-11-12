import z, { ZodType } from "zod";
import {
  ReportReason,
  ReportReasonSchema,
  ReportResolutionStatus,
  ReportResolutionStatusSchema,
} from "../constants/report.constants";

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

export type CreateReportDto = Partial<
  Pick<ReportDto, "petId" | "reason" | "message">
>;

export const ReportDtoSchema = z.object({
  id: z.string(),
  petId: z.string(),
  reason: ReportReasonSchema,
  message: z.string(),
  reporterId: z.string(),
  createdAt: z.date(),
  resolutionStatus: ReportResolutionStatusSchema.nullable().optional(),
  resolutionNote: z.string().nullable().optional(),
}) satisfies ZodType<ReportDto>;

export const CreateReportDtoSchema = ReportDtoSchema.pick({
  petId: true,
  reason: true,
  message: true,
}).partial() satisfies ZodType<CreateReportDto>;
