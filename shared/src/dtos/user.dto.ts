import z, { ZodType } from "zod";
import { UserRole, UserRoleSchema } from "../constants/user.constants";

export type UpdateUserDto = {
  name?: string;
  fcmTokens?: string[];
};

export const UpdateUserDtoSchema = z.object({
  name: z
    .string({ error: "NAME_MUST_BE_STRING" })
    .min(2, { error: "NAME_TOO_SHORT" })
    .max(100, { error: "NAME_TOO_LONG" })
    .optional(),
  fcmTokens: z
    .array(z.string({ error: "FCM_TOKEN_MUST_BE_STRING" }))
    .optional(),
}) satisfies ZodType<UpdateUserDto>;

export type UserDto = UpdateUserDto & {
  id: string;
  email: string;
  uid: string;
  role: UserRole;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date | null;
};

export const UserDtoSchema = UpdateUserDtoSchema.extend({
  id: z.uuidv4({ error: "INVALID_UUID" }),
  email: z.email({ error: "INVALID_EMAIL" }),
  uid: z.string({ error: "UID_MUST_BE_STRING" }),
  role: UserRoleSchema,
  createdAt: z.date({ error: "INVALID_DATE" }),
  updatedAt: z.date({ error: "INVALID_DATE" }),
  deletedAt: z.date({ error: "INVALID_DATE" }).nullable().optional(),
}) satisfies ZodType<UserDto>;
