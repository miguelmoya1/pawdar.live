import z, { ZodType } from "zod";

export type NotificationDto = {
  id: string;
  type: string;
  message: string;
  createdAt: Date;
  petId: string | null;
  isRead: boolean | null;
};

export const NotificationDtoSchema = z.object({
  id: z.uuidv4({ error: "ID_MUST_BE_UUID_V4" }),
  type: z.string({ error: "TYPE_MUST_BE_STRING" }),
  message: z.string({ error: "MESSAGE_MUST_BE_STRING" }),
  createdAt: z.date({ error: "CREATED_AT_MUST_BE_DATE" }),
  petId: z.string({ error: "PET_ID_MUST_BE_STRING" }).nullable(),
  isRead: z.boolean({ error: "IS_READ_MUST_BE_BOOLEAN" }).nullable(),
}) satisfies ZodType<NotificationDto>;
