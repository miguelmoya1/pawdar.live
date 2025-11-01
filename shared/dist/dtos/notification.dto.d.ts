import z from "zod";
export declare const NotificationDtoSchema: z.ZodObject<{
    uid: z.ZodString;
    type: z.ZodString;
    message: z.ZodString;
    createdAt: z.ZodDate;
    petId: z.ZodNullable<z.ZodString>;
    isRead: z.ZodNullable<z.ZodBoolean>;
}, z.core.$strip>;
export type NotificationDto = z.infer<typeof NotificationDtoSchema>;
//# sourceMappingURL=notification.dto.d.ts.map