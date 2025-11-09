import z from "zod";
import { UserRole } from "../constants/user.constants";
export type UpdateUserDto = {
    name: string;
    fcmTokens: string[];
};
export declare const UpdateUserDtoSchema: z.ZodObject<{
    name: z.ZodString;
    fcmTokens: z.ZodArray<z.ZodString>;
}, z.core.$strip>;
export type UserDto = UpdateUserDto & {
    id: string;
    email: string;
    uid: string;
    role: UserRole;
    createdAt: Date;
    updatedAt: Date;
    deletedAt: Date | null;
};
export declare const UserDtoSchema: z.ZodObject<{
    name: z.ZodString;
    fcmTokens: z.ZodArray<z.ZodString>;
    id: z.ZodUUID;
    email: z.ZodEmail;
    uid: z.ZodString;
    role: z.ZodEnum<{
        USER: "USER";
        ADMIN: "ADMIN";
    }>;
    createdAt: z.ZodDate;
    updatedAt: z.ZodDate;
    deletedAt: z.ZodNullable<z.ZodDate>;
}, z.core.$strip>;
//# sourceMappingURL=user.dto.d.ts.map