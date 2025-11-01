import z from "zod";
export declare const CreateSightingDtoSchema: z.ZodObject<{
    petId: z.ZodString;
    message: z.ZodString;
    location: z.ZodObject<{
        lat: z.ZodNumber;
        lng: z.ZodNumber;
    }, z.core.$strip>;
}, z.core.$strip>;
export type CreateSightingDto = z.infer<typeof CreateSightingDtoSchema>;
export declare const SightingDtoSchema: z.ZodObject<{
    petId: z.ZodString;
    message: z.ZodString;
    location: z.ZodObject<{
        lat: z.ZodNumber;
        lng: z.ZodNumber;
    }, z.core.$strip>;
    id: z.ZodString;
    userId: z.ZodString;
    createdAt: z.ZodDate;
}, z.core.$strip>;
export type SightingDto = z.infer<typeof SightingDtoSchema>;
//# sourceMappingURL=sighting.dto.d.ts.map