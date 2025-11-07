import z from "zod";
export type NotificationDto = {
    uid: string;
    type: string;
    message: string;
    createdAt: Date;
    petId: string | null;
    isRead: boolean | null;
};
export declare const NotificationDtoSchema: z.ZodObject<{
    uid: z.ZodString;
    type: z.ZodString;
    message: z.ZodString;
    createdAt: z.ZodDate;
    petId: z.ZodNullable<z.ZodString>;
    isRead: z.ZodNullable<z.ZodBoolean>;
}, z.core.$strip>;
//# sourceMappingURL=notification.dto.d.ts.map