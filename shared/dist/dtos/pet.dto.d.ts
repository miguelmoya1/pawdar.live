import z from "zod";
import { PetSex, PetSize, PetStatus, PetType } from "../constants/pet.constants";
export type CreatePetDto = {
    name: string;
    imagesUrl: string[];
    birthDate: Date;
};
export declare const CreatePetDtoSchema: z.ZodObject<{
    name: z.ZodString;
    imagesUrl: z.ZodArray<z.ZodURL>;
    birthDate: z.ZodCoercedDate<unknown>;
}, z.core.$strip>;
export type UpdatePetDto = CreatePetDto & {
    type: PetType;
    description: string | null;
    breed: string | null;
    color: string | null;
    sex: PetSex | null;
    size: PetSize | null;
};
export declare const UpdatePetDtoSchema: z.ZodObject<{
    name: z.ZodString;
    imagesUrl: z.ZodArray<z.ZodURL>;
    birthDate: z.ZodCoercedDate<unknown>;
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
    type: z.ZodEnum<{
        DOG: "DOG";
        CAT: "CAT";
        BIRD: "BIRD";
        RODENT: "RODENT";
        OTHER: "OTHER";
    }>;
}, z.core.$strip>;
export type PetDto = UpdatePetDto & {
    id: string;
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
export declare const PetDtoSchema: z.ZodObject<{
    name: z.ZodString;
    imagesUrl: z.ZodArray<z.ZodURL>;
    birthDate: z.ZodCoercedDate<unknown>;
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
    type: z.ZodEnum<{
        DOG: "DOG";
        CAT: "CAT";
        BIRD: "BIRD";
        RODENT: "RODENT";
        OTHER: "OTHER";
    }>;
    id: z.ZodString;
    status: z.ZodDefault<z.ZodEnum<{
        MISSING: "MISSING";
        FOUND: "FOUND";
        SAFE: "SAFE";
        ARCHIVED_BY_MODERATOR: "ARCHIVED_BY_MODERATOR";
    }>>;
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
export type GetNearbyPetsDto = {
    latitude: number;
    longitude: number;
    radiusKm: number;
};
export declare const GetNearbyPetsSchema: z.ZodObject<{
    latitude: z.ZodCoercedNumber<unknown>;
    longitude: z.ZodCoercedNumber<unknown>;
    radiusKm: z.ZodDefault<z.ZodOptional<z.ZodCoercedNumber<unknown>>>;
}, z.core.$strip>;
export type UpdateStatusPetDto = {
    status: PetStatus;
    latitude?: number;
    longitude?: number;
};
export declare const UpdateStatusPetDtoSchema: z.ZodObject<{
    status: z.ZodEnum<{
        MISSING: "MISSING";
        FOUND: "FOUND";
        SAFE: "SAFE";
        ARCHIVED_BY_MODERATOR: "ARCHIVED_BY_MODERATOR";
    }>;
    latitude: z.ZodOptional<z.ZodNumber>;
    longitude: z.ZodOptional<z.ZodNumber>;
}, z.core.$strip>;
//# sourceMappingURL=pet.dto.d.ts.map