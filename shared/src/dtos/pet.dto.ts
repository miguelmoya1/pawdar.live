import z from "zod";
import {
  PetSexSchema,
  PetSizeSchema,
  PetStatusSchema,
  PetTypeSchema,
} from "../constants/pet.constants";

// Create Pet DTO
export const CreatePetDtoSchema = z.object({
  name: z
    .string({ error: "NAME_MUST_BE_STRING" })
    .min(2, { error: "NAME_TOO_SHORT" })
    .max(100, { error: "NAME_TOO_LONG" }),
  imageUrl: z.url({ error: "IMAGE_URL_MUST_BE_URL" }),
});

export type CreatePetDto = z.infer<typeof CreatePetDtoSchema>;

// Update Pet DTO
export const UpdatePetDtoSchema = CreatePetDtoSchema.extend({});

export type UpdatePetDto = z.infer<typeof UpdatePetDtoSchema>;

// Pet DTO (full)
export const PetDtoSchema = CreatePetDtoSchema.extend({});

export type PetDto = z.infer<typeof PetDtoSchema>;

export const GetNearbyPetsSchema = z.object({
  latitude: z.coerce
    .number({ error: "MUST_BE_NUMBER" })
    .min(-90, "INVALID_LATITUDE")
    .max(90, ""),

  longitude: z.coerce
    .number({ error: "MUST_BE_NUMBER" })
    .min(-180, "INVALID_LONGITUDE")
    .max(180, "INVALID_LONGITUDE"),

  radiusKm: z.coerce
    .number({ error: "MUST_BE_NUMBER" })
    .positive("MUST_BE_POSITIVE")
    .max(20, "MAX_RADIUS_20")
    .optional()
    .default(5),
});

export type GetNearbyPetsDto = z.infer<typeof GetNearbyPetsSchema>;
