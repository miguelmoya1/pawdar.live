import z from "zod";

export const UserRoleSchema = z.enum(["USER", "ADMIN"]);
export type UserRole = z.infer<typeof UserRoleSchema>;

// Export enum values for runtime usage
export const UserRole = UserRoleSchema.enum;
