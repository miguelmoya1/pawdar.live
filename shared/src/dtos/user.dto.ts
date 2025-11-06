import z from "zod";
import { UserRoleSchema } from "../constants/user.constants";

export const UpdateUserDtoSchema = z.object({
  name: z
    .string({ error: "NAME_MUST_BE_STRING" })
    .min(2, { error: "NAME_TOO_SHORT" })
    .max(100, { error: "NAME_TOO_LONG" })
    .optional(),
  fcmTokens: z
    .array(z.string({ error: "FCM_TOKEN_MUST_BE_STRING" }))
    .optional(),
});

export type UpdateUserDto = z.infer<typeof UpdateUserDtoSchema>;

export const UserDtoSchema = UpdateUserDtoSchema.extend({
  id: z.uuidv4({ error: "INVALID_UUID" }),
  email: z.email({ error: "INVALID_EMAIL" }),
  uid: z.string({ error: "UID_MUST_BE_STRING" }),
  role: UserRoleSchema,
  createdAt: z.date({ error: "INVALID_DATE" }),
  updatedAt: z.date({ error: "INVALID_DATE" }),
  deletedAt: z.date({ error: "INVALID_DATE" }).nullable().optional(),
});

export type UserDto = z.infer<typeof UserDtoSchema>;
