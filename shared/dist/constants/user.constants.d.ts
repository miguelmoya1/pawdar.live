import z from "zod";
export declare const UserRoleSchema: z.ZodEnum<{
    USER: "USER";
    ADMIN: "ADMIN";
}>;
export type UserRole = z.infer<typeof UserRoleSchema>;
export declare const UserRole: {
    USER: "USER";
    ADMIN: "ADMIN";
};
//# sourceMappingURL=user.constants.d.ts.map