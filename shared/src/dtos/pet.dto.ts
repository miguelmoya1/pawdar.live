import z from "zod";
import {
  PetSexSchema,
  PetSizeSchema,
  PetStatusSchema,
  PetTypeSchema,
} from "../constants/pet.constants";

// GeoPoint schema for location
export const GeoPointSchema = z.object({
  lat: z.number().min(-90).max(90),
  lng: z.number().min(-180).max(180),
});

export type GeoPoint = z.infer<typeof GeoPointSchema>;

// Create Pet DTO
export const CreatePetDtoSchema = z.object({
  name: z
    .string({ message: "NAME_REQUIRED" })
    .min(1, { message: "NAME_TOO_SHORT" })
    .max(100, { message: "NAME_TOO_LONG" }),
  birthDate: z.string({ message: "BIRTH_DATE_REQUIRED" }),
  breed: z.string().nullable(),
  sex: PetSexSchema,
  color: z.string().nullable(),
  size: PetSizeSchema,
  type: PetTypeSchema,
  description: z
    .string({ message: "DESCRIPTION_REQUIRED" })
    .min(10, { message: "DESCRIPTION_TOO_SHORT" })
    .max(500, { message: "DESCRIPTION_TOO_LONG" }),
});

export type CreatePetDto = z.infer<typeof CreatePetDtoSchema>;

// Update Pet DTO
export const UpdatePetDtoSchema = z.object({
  ownerId: z.string().nullable().optional(),
  name: z.string().nullable().optional(),
  birthDate: z.string().nullable().optional(),
  breed: z.string().nullable().optional(),
  sex: PetSexSchema.nullable().optional(),
  color: z.string().nullable().optional(),
  size: PetSizeSchema.nullable().optional(),
  type: PetTypeSchema.nullable().optional(),
  description: z.string().nullable().optional(),
  imagesUrl: z.array(z.string()).nullable().optional(),
  status: PetStatusSchema.nullable().optional(),
  isUnderReview: z.boolean().nullable().optional(),
  location: GeoPointSchema.nullable().optional(),
});

export type UpdatePetDto = z.infer<typeof UpdatePetDtoSchema>;

// Pet DTO (full)
export const PetDtoSchema = CreatePetDtoSchema.extend({
  id: z.string(),
  ownerId: z.string(),
  owner: z.object({
    uid: z.string(),
    name: z.string(),
  }),
  imagesUrl: z.array(z.string()),
  status: PetStatusSchema,
  isUnderReview: z.boolean(),
  location: GeoPointSchema.nullable(),
  reportCount: z.number(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type PetDto = z.infer<typeof PetDtoSchema>;
