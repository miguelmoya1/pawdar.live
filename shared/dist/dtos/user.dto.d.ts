import z from "zod";
import { UserRole } from "../constants/user.constants";
export type UserDto = {
    id: string;
    uid: string;
    email: string;
    name: string;
    fcmTokens: string[];
    role: UserRole;
    createdAt: Date;
    updatedAt: Date;
    deletedAt: Date | null;
};
export type UpdateUserDto = Partial<Pick<UserDto, "name" | "fcmTokens">>;
export declare const UserDtoSchema: z.ZodObject<{
    id: z.ZodUUID;
    name: z.ZodString;
    fcmTokens: z.ZodArray<z.ZodString>;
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
export declare const UpdateUserDtoSchema: z.ZodObject<{
    name: z.ZodOptional<z.ZodString>;
    fcmTokens: z.ZodOptional<z.ZodArray<z.ZodString>>;
}, z.core.$strip>;
//# sourceMappingURL=user.dto.d.ts.map