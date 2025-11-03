import z from "zod";
export declare const CreateUserDtoSchema: z.ZodObject<{
    name: z.ZodString;
    email: z.ZodEmail;
}, z.core.$strip>;
export type CreateUserDto = z.infer<typeof CreateUserDtoSchema>;
export declare const UpdateUserDtoSchema: z.ZodObject<{
    name: z.ZodOptional<z.ZodString>;
    email: z.ZodOptional<z.ZodEmail>;
    role: z.ZodOptional<z.ZodEnum<{
        USER: "USER";
        ADMIN: "ADMIN";
    }>>;
}, z.core.$strip>;
export type UpdateUserDto = z.infer<typeof UpdateUserDtoSchema>;
export declare const UserDtoSchema: z.ZodObject<{
    name: z.ZodString;
    email: z.ZodEmail;
    id: z.ZodUUID;
    uid: z.ZodString;
    role: z.ZodEnum<{
        USER: "USER";
        ADMIN: "ADMIN";
    }>;
    createdAt: z.ZodDate;
    updatedAt: z.ZodDate;
    deletedAt: z.ZodOptional<z.ZodNullable<z.ZodDate>>;
}, z.core.$strip>;
export type UserDto = z.infer<typeof UserDtoSchema>;
//# sourceMappingURL=user.dto.d.ts.map