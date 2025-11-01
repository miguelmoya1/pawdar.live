import z from "zod";
export declare const PetTypeSchema: z.ZodEnum<{
    DOG: "DOG";
    CAT: "CAT";
    BIRD: "BIRD";
    RODENT: "RODENT";
    OTHER: "OTHER";
}>;
export type PetType = z.infer<typeof PetTypeSchema>;
export declare const PetType: {
    DOG: "DOG";
    CAT: "CAT";
    BIRD: "BIRD";
    RODENT: "RODENT";
    OTHER: "OTHER";
};
export declare const PetSexSchema: z.ZodEnum<{
    MALE: "MALE";
    FEMALE: "FEMALE";
}>;
export type PetSex = z.infer<typeof PetSexSchema>;
export declare const PetSex: {
    MALE: "MALE";
    FEMALE: "FEMALE";
};
export declare const PetSizeSchema: z.ZodEnum<{
    SMALL: "SMALL";
    MEDIUM: "MEDIUM";
    LARGE: "LARGE";
}>;
export type PetSize = z.infer<typeof PetSizeSchema>;
export declare const PetSize: {
    SMALL: "SMALL";
    MEDIUM: "MEDIUM";
    LARGE: "LARGE";
};
export declare const PetStatusSchema: z.ZodEnum<{
    MISSING: "MISSING";
    FOUND: "FOUND";
    SAFE: "SAFE";
    ARCHIVED_BY_MODERATOR: "ARCHIVED_BY_MODERATOR";
}>;
export type PetStatus = z.infer<typeof PetStatusSchema>;
export declare const PetStatus: {
    MISSING: "MISSING";
    FOUND: "FOUND";
    SAFE: "SAFE";
    ARCHIVED_BY_MODERATOR: "ARCHIVED_BY_MODERATOR";
};
//# sourceMappingURL=pet.constants.d.ts.map