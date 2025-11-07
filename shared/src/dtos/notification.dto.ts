import z, { ZodType } from "zod";

export type NotificationDto = {
  uid: string;
  type: string;
  message: string;
  createdAt: Date;
  petId: string | null;
  isRead: boolean | null;
};

export const NotificationDtoSchema = z.object({
  uid: z.string(),
  type: z.string(),
  message: z.string(),
  createdAt: z.date(),
  petId: z.string().nullable(),
  isRead: z.boolean().nullable(),
}) satisfies ZodType<NotificationDto>;
