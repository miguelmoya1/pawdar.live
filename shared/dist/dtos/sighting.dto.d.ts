import z from "zod";
export type SightingDto = {
    id: string;
    petId: string;
    message: string;
    latitude: number;
    longitude: number;
    userId: string;
    createdAt: Date;
};
export type CreateSightingDto = Partial<Pick<SightingDto, "petId" | "message" | "latitude" | "longitude">>;
export declare const SightingDtoSchema: z.ZodObject<{
    id: z.ZodString;
    userId: z.ZodString;
    createdAt: z.ZodDate;
    petId: z.ZodString;
    message: z.ZodString;
    latitude: z.ZodNumber;
    longitude: z.ZodNumber;
}, z.core.$strip>;
export declare const CreateSightingDtoSchema: z.ZodObject<{
    message: z.ZodOptional<z.ZodString>;
    petId: z.ZodOptional<z.ZodString>;
    latitude: z.ZodOptional<z.ZodNumber>;
    longitude: z.ZodOptional<z.ZodNumber>;
}, z.core.$strip>;
//# sourceMappingURL=sighting.dto.d.ts.map