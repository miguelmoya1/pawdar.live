import z from "zod";
import { PetSex, PetSize, PetStatus, PetType } from "../constants/pet.constants";
export type PetDto = {
    id: string;
    name: string;
    imagesUrl: string[];
    birthDate: Date;
    type: PetType;
    aiDescription: string | null;
    aiTags: string[];
    description: string | null;
    breed: string | null;
    color: string | null;
    sex: PetSex | null;
    size: PetSize | null;
    status: PetStatus;
    latitude: number | null;
    longitude: number | null;
    reportCount: number;
    ownerId: string;
    owner: {
        id: string;
        name: string;
    };
    createdAt: Date;
    updatedAt: Date;
    deletedAt: Date | null;
};
export type CreatePetDto = Pick<PetDto, "name" | "birthDate"> & {
    imageUrl: string;
};
export type UpdatePetDto = Partial<Pick<PetDto, "name" | "imagesUrl" | "birthDate" | "type" | "description" | "breed" | "color" | "sex" | "size">>;
export declare const PetDtoSchema: z.ZodObject<{
    id: z.ZodString;
    name: z.ZodString;
    imagesUrl: z.ZodArray<z.ZodString>;
    birthDate: z.ZodDate;
    type: z.ZodEnum<{
        DOG: "DOG";
        CAT: "CAT";
        BIRD: "BIRD";
        RODENT: "RODENT";
        OTHER: "OTHER";
    }>;
    aiDescription: z.ZodNullable<z.ZodString>;
    aiTags: z.ZodArray<z.ZodString>;
    description: z.ZodNullable<z.ZodString>;
    breed: z.ZodNullable<z.ZodString>;
    color: z.ZodNullable<z.ZodString>;
    sex: z.ZodNullable<z.ZodEnum<{
        MALE: "MALE";
        FEMALE: "FEMALE";
    }>>;
    size: z.ZodNullable<z.ZodEnum<{
        SMALL: "SMALL";
        MEDIUM: "MEDIUM";
        LARGE: "LARGE";
    }>>;
    status: z.ZodEnum<{
        MISSING: "MISSING";
        FOUND: "FOUND";
        SAFE: "SAFE";
        ARCHIVED_BY_MODERATOR: "ARCHIVED_BY_MODERATOR";
    }>;
    latitude: z.ZodNullable<z.ZodNumber>;
    longitude: z.ZodNullable<z.ZodNumber>;
    reportCount: z.ZodDefault<z.ZodNumber>;
    ownerId: z.ZodString;
    owner: z.ZodObject<{
        id: z.ZodString;
        name: z.ZodString;
    }, z.core.$strip>;
    createdAt: z.ZodDate;
    updatedAt: z.ZodDate;
    deletedAt: z.ZodNullable<z.ZodDate>;
}, z.core.$strip>;
export declare const CreatePetDtoSchema: z.ZodObject<{
    name: z.ZodNonOptional<z.ZodString>;
    birthDate: z.ZodNonOptional<z.ZodDate>;
    imageUrl: z.ZodNonOptional<z.ZodString>;
}, z.core.$strip>;
export declare const UpdatePetDtoSchema: z.ZodObject<{
    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    name: z.ZodOptional<z.ZodString>;
    imagesUrl: z.ZodOptional<z.ZodArray<z.ZodString>>;
    birthDate: z.ZodOptional<z.ZodDate>;
    breed: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    color: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    sex: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
        MALE: "MALE";
        FEMALE: "FEMALE";
    }>>>;
    size: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
        SMALL: "SMALL";
        MEDIUM: "MEDIUM";
        LARGE: "LARGE";
    }>>>;
}, z.core.$strip>;
export type GetNearbyPetsDto = {
    latitude?: number | null;
    longitude?: number | null;
    radiusKm?: number;
};
export declare const GetNearbyPetsSchema: z.ZodObject<{
    latitude: z.ZodOptional<z.ZodNullable<z.ZodCoercedNumber<unknown>>>;
    longitude: z.ZodOptional<z.ZodNullable<z.ZodCoercedNumber<unknown>>>;
    radiusKm: z.ZodDefault<z.ZodOptional<z.ZodCoercedNumber<unknown>>>;
}, z.core.$strip>;
export type UpdateStatusPetDto = Pick<PetDto, "status"> & Partial<Pick<PetDto, "latitude" | "longitude">>;
export declare const UpdateStatusPetDtoSchema: z.ZodObject<{
    status: z.ZodEnum<{
        MISSING: "MISSING";
        FOUND: "FOUND";
        SAFE: "SAFE";
        ARCHIVED_BY_MODERATOR: "ARCHIVED_BY_MODERATOR";
    }>;
    latitude: z.ZodOptional<z.ZodCoercedNumber<unknown>>;
    longitude: z.ZodOptional<z.ZodCoercedNumber<unknown>>;
}, z.core.$strip>;
//# sourceMappingURL=pet.dto.d.ts.map