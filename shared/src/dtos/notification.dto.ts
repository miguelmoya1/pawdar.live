import z from "zod";

export const NotificationDtoSchema = z.object({
  uid: z.string(),
  type: z.string(),
  message: z.string(),
  createdAt: z.date(),
  petId: z.string().nullable(),
  isRead: z.boolean().nullable(),
});

export type NotificationDto = z.infer<typeof NotificationDtoSchema>;
