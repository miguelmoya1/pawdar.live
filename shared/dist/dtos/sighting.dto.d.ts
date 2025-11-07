import z from "zod";
export type CreateSightingDto = {
    petId: string;
    message: string;
    latitude: number;
    longitude: number;
};
export declare const CreateSightingDtoSchema: z.ZodObject<{
    petId: z.ZodString;
    message: z.ZodString;
    latitude: z.ZodNumber;
    longitude: z.ZodNumber;
}, z.core.$strip>;
export type SightingDto = CreateSightingDto & {
    id: string;
    userId: string;
    createdAt: Date;
};
export declare const SightingDtoSchema: z.ZodObject<{
    petId: z.ZodString;
    message: z.ZodString;
    latitude: z.ZodNumber;
    longitude: z.ZodNumber;
    id: z.ZodString;
    userId: z.ZodString;
    createdAt: z.ZodDate;
}, z.core.$strip>;
//# sourceMappingURL=sighting.dto.d.ts.map