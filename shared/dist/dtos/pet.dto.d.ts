import z from "zod";
export declare const GeoPointSchema: z.ZodObject<{
    lat: z.ZodNumber;
    lng: z.ZodNumber;
}, z.core.$strip>;
export type GeoPoint = z.infer<typeof GeoPointSchema>;
export declare const CreatePetDtoSchema: z.ZodObject<{
    name: z.ZodString;
    birthDate: z.ZodString;
    breed: z.ZodNullable<z.ZodString>;
    sex: z.ZodEnum<{
        MALE: "MALE";
        FEMALE: "FEMALE";
    }>;
    color: z.ZodNullable<z.ZodString>;
    size: z.ZodEnum<{
        SMALL: "SMALL";
        MEDIUM: "MEDIUM";
        LARGE: "LARGE";
    }>;
    type: z.ZodEnum<{
        DOG: "DOG";
        CAT: "CAT";
        BIRD: "BIRD";
        RODENT: "RODENT";
        OTHER: "OTHER";
    }>;
    description: z.ZodString;
}, z.core.$strip>;
export type CreatePetDto = z.infer<typeof CreatePetDtoSchema>;
export declare const UpdatePetDtoSchema: z.ZodObject<{
    ownerId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    name: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    birthDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    breed: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    sex: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
        MALE: "MALE";
        FEMALE: "FEMALE";
    }>>>;
    color: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    size: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
        SMALL: "SMALL";
        MEDIUM: "MEDIUM";
        LARGE: "LARGE";
    }>>>;
    type: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
        DOG: "DOG";
        CAT: "CAT";
        BIRD: "BIRD";
        RODENT: "RODENT";
        OTHER: "OTHER";
    }>>>;
    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    imagesUrl: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>;
    status: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
        MISSING: "MISSING";
        FOUND: "FOUND";
        SAFE: "SAFE";
        ARCHIVED_BY_MODERATOR: "ARCHIVED_BY_MODERATOR";
    }>>>;
    isUnderReview: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    location: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        lat: z.ZodNumber;
        lng: z.ZodNumber;
    }, z.core.$strip>>>;
}, z.core.$strip>;
export type UpdatePetDto = z.infer<typeof UpdatePetDtoSchema>;
export declare const PetDtoSchema: z.ZodObject<{
    name: z.ZodString;
    birthDate: z.ZodString;
    breed: z.ZodNullable<z.ZodString>;
    sex: z.ZodEnum<{
        MALE: "MALE";
        FEMALE: "FEMALE";
    }>;
    color: z.ZodNullable<z.ZodString>;
    size: z.ZodEnum<{
        SMALL: "SMALL";
        MEDIUM: "MEDIUM";
        LARGE: "LARGE";
    }>;
    type: z.ZodEnum<{
        DOG: "DOG";
        CAT: "CAT";
        BIRD: "BIRD";
        RODENT: "RODENT";
        OTHER: "OTHER";
    }>;
    description: z.ZodString;
    id: z.ZodString;
    ownerId: z.ZodString;
    owner: z.ZodObject<{
        uid: z.ZodString;
        name: z.ZodString;
    }, z.core.$strip>;
    imagesUrl: z.ZodArray<z.ZodString>;
    status: z.ZodEnum<{
        MISSING: "MISSING";
        FOUND: "FOUND";
        SAFE: "SAFE";
        ARCHIVED_BY_MODERATOR: "ARCHIVED_BY_MODERATOR";
    }>;
    isUnderReview: z.ZodBoolean;
    location: z.ZodNullable<z.ZodObject<{
        lat: z.ZodNumber;
        lng: z.ZodNumber;
    }, z.core.$strip>>;
    reportCount: z.ZodNumber;
    createdAt: z.ZodDate;
    updatedAt: z.ZodDate;
}, z.core.$strip>;
export type PetDto = z.infer<typeof PetDtoSchema>;
//# sourceMappingURL=pet.dto.d.ts.map