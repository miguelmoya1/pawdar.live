import z, { ZodType } from "zod";
import {
  PetSex,
  PetSexSchema,
  PetSize,
  PetSizeSchema,
  PetStatus,
  PetStatusSchema,
  PetType,
  PetTypeSchema,
} from "../constants/pet.constants";

export type CreatePetDto = {
  name: string;
  imagesUrl: string[];
  birthDate: Date;
};

export const CreatePetDtoSchema = z.object({
  name: z
    .string({ error: "NAME_MUST_BE_STRING" })
    .min(2, { error: "NAME_TOO_SHORT" })
    .max(100, { error: "NAME_TOO_LONG" }),
  imagesUrl: z
    .array(z.url({ error: "INVALID_URL" }))
    .length(1, { error: "AT_LEAST_ONE_IMAGE" }),
  birthDate: z.coerce.date({ error: "BIRTHDATE_MUST_BE_DATE" }),
}) satisfies ZodType<CreatePetDto>;

export type UpdatePetDto = CreatePetDto & {
  type: PetType;
  description: string | null;
  breed: string | null;
  color: string | null;
  sex: PetSex | null;
  size: PetSize | null;
};

export const UpdatePetDtoSchema = CreatePetDtoSchema.extend({
  description: z
    .string({ error: "DESCRIPTION_MUST_BE_STRING" })
    .min(10, { error: "DESCRIPTION_TOO_SHORT" })
    .max(1000, { error: "DESCRIPTION_TOO_LONG" })
    .nullable(),
  breed: z
    .string({ error: "BREED_MUST_BE_STRING" })
    .min(2, { error: "BREED_TOO_SHORT" })
    .nullable(),
  color: z
    .string({ error: "COLOR_MUST_BE_STRING" })
    .min(2, { error: "COLOR_TOO_SHORT" })
    .nullable(),
  sex: PetSexSchema.nullable(),
  size: PetSizeSchema.nullable(),
  type: PetTypeSchema,
}) satisfies ZodType<UpdatePetDto>;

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

export const PetDtoSchema = UpdatePetDtoSchema.extend({
  id: z.string({ error: "ID_MUST_BE_STRING" }),
  status: PetStatusSchema.default(PetStatus.SAFE),
  latitude: z.number({ error: "LATITUDE_MUST_BE_NUMBER" }).nullable(),
  longitude: z.number({ error: "LONGITUDE_MUST_BE_NUMBER" }).nullable(),
  reportCount: z
    .number({ error: "REPORT_COUNT_MUST_BE_NUMBER" })
    .min(0)
    .default(0),
  ownerId: z.string({ error: "OWNER_ID_MUST_BE_STRING" }),
  owner: z.object({
    id: z.string({ error: "OWNER_ID_MUST_BE_STRING" }),
    name: z.string({ error: "OWNER_NAME_MUST_BE_STRING" }),
  }),
  createdAt: z.date({ error: "CREATED_AT_MUST_BE_DATE" }),
  updatedAt: z.date({ error: "UPDATED_AT_MUST_BE_DATE" }),
  deletedAt: z.date({ error: "DELETED_AT_MUST_BE_DATE" }).nullable(),
}) satisfies ZodType<PetDto>;

export type GetNearbyPetsDto = {
  latitude: number;
  longitude: number;
  radiusKm: number;
};

export const GetNearbyPetsSchema = z.object({
  latitude: z.coerce
    .number({ error: "MUST_BE_NUMBER" })
    .min(-90, "INVALID_LATITUDE")
    .max(90, "INVALID_LATITUDE"),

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
}) satisfies ZodType<GetNearbyPetsDto>;

export type UpdateStatusPetDto = {
  status: PetStatus;
  latitude?: number;
  longitude?: number;
};

export const UpdateStatusPetDtoSchema = z
  .object({
    status: PetStatusSchema,
    latitude: z
      .number({ error: "LATITUDE_MUST_BE_NUMBER" })
      .min(-90, { error: "INVALID_LATITUDE" })
      .max(90, { error: "INVALID_LATITUDE" })
      .optional(),
    longitude: z
      .number({ error: "LONGITUDE_MUST_BE_NUMBER" })
      .min(-180, { error: "INVALID_LONGITUDE" })
      .max(180, { error: "INVALID_LONGITUDE" })
      .optional(),
  })
  .refine(
    (data) => {
      if (data.status !== PetStatus.SAFE) {
        return data.latitude !== undefined && data.longitude !== undefined;
      }
      return true;
    },
    {
      error: "COORDINATES_REQUIRED_FOR_NON_SAFE_STATUS",
      path: ["latitude", "longitude"],
    }
  ) satisfies ZodType<UpdateStatusPetDto>;
