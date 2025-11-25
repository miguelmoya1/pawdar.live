"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
/*
export const UserDtoSchema = z.object({
  id: z.uuidv4({ error: "INVALID_UUID" }),
  name: z.string({ error: "NAME_MUST_BE_STRING" }),
  fcmTokens: z.array(z.string({ error: "FCM_TOKEN_MUST_BE_STRING" })),
  email: z.email({ error: "INVALID_EMAIL" }),
  uid: z.string({ error: "UID_MUST_BE_STRING" }),
  role: UserRoleSchema,
  createdAt: z.date({ error: "INVALID_DATE" }),
  updatedAt: z.date({ error: "INVALID_DATE" }),
  deletedAt: z.date({ error: "INVALID_DATE" }).nullable(),
}) satisfies ZodType<UserDto>;

export const UpdateUserDtoSchema = UserDtoSchema.pick({
  name: true,
  fcmTokens: true,
}).partial() satisfies ZodType<UpdateUserDto>;
*/
