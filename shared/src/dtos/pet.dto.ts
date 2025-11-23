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

export type UpdatePetDto = Partial<
  Pick<
    PetDto,
    | "name"
    | "imagesUrl"
    | "birthDate"
    | "type"
    | "description"
    | "breed"
    | "color"
    | "sex"
    | "size"
  >
>;

export const PetDtoSchema = z.object({
  id: z.string({ error: "ID_MUST_BE_STRING" }),
  name: z.string({ error: "NAME_MUST_BE_STRING" }),
  imagesUrl: z.array(z.string({ error: "IMAGE_URL_MUST_BE_STRING" })),
  birthDate: z.date({ error: "BIRTHDATE_MUST_BE_DATE" }),
  type: PetTypeSchema,

  aiDescription: z
    .string({ error: "AI_DESCRIPTION_MUST_BE_STRING" })
    .nullable(),
  aiTags: z.array(z.string({ error: "AI_TAGS_MUST_BE_STRING" })),

  description: z.string({ error: "DESCRIPTION_MUST_BE_STRING" }).nullable(),
  breed: z.string({ error: "BREED_MUST_BE_STRING" }).nullable(),
  color: z.string({ error: "COLOR_MUST_BE_STRING" }).nullable(),
  sex: PetSexSchema.nullable(),
  size: PetSizeSchema.nullable(),
  status: PetStatusSchema,
  latitude: z.number({ error: "LATITUDE_MUST_BE_NUMBER" }).nullable(),
  longitude: z.number({ error: "LONGITUDE_MUST_BE_NUMBER" }).nullable(),
  reportCount: z.number({ error: "REPORT_COUNT_MUST_BE_NUMBER" }).default(0),
  ownerId: z.string({ error: "OWNER_ID_MUST_BE_STRING" }),
  owner: z.object({
    id: z.string({ error: "OWNER_ID_MUST_BE_STRING" }),
    name: z.string({ error: "OWNER_NAME_MUST_BE_STRING" }),
  }),
  createdAt: z.date({ error: "CREATED_AT_MUST_BE_DATE" }),
  updatedAt: z.date({ error: "UPDATED_AT_MUST_BE_DATE" }),
  deletedAt: z.date({ error: "DELETED_AT_MUST_BE_DATE" }).nullable(),
}) satisfies ZodType<PetDto>;

export const CreatePetDtoSchema = PetDtoSchema.pick({
  name: true,
  birthDate: true,
})
  .extend({
    imageUrl: z.string({ error: "IMAGE_URL_MUST_BE_STRING" }),
  })
  .required() satisfies ZodType<CreatePetDto>;

export const UpdatePetDtoSchema = PetDtoSchema.pick({
  name: true,
  imagesUrl: true,
  birthDate: true,
  description: true,
  breed: true,
  color: true,
  sex: true,
  size: true,
}).partial() satisfies ZodType<UpdatePetDto>;

export type GetNearbyPetsDto = {
  latitude?: number | null;
  longitude?: number | null;
  radiusKm?: number;
};

export const GetNearbyPetsSchema = z.object({
  latitude: z.coerce
    .number({ error: "MUST_BE_NUMBER" })
    .min(-90, "INVALID_LATITUDE")
    .max(90, "INVALID_LATITUDE")
    .nullable()
    .optional(),
  longitude: z.coerce
    .number({ error: "MUST_BE_NUMBER" })
    .min(-180, "INVALID_LONGITUDE")
    .max(180, "INVALID_LONGITUDE")
    .nullable()
    .optional(),
  radiusKm: z.coerce
    .number({ error: "MUST_BE_NUMBER" })
    .max(20, "MAX_RADIUS_20")
    .positive("MUST_BE_POSITIVE")
    .optional()
    .default(5),
}) satisfies ZodType<GetNearbyPetsDto>;

export type UpdateStatusPetDto = Pick<PetDto, "status"> &
  Partial<Pick<PetDto, "latitude" | "longitude">>;

export const UpdateStatusPetDtoSchema = z
  .object({
    status: PetStatusSchema,
    latitude: z.coerce
      .number({ error: "LATITUDE_MUST_BE_NUMBER" })
      .min(-90, "LATITUDE_MIN_-90")
      .max(90, "LATITUDE_MAX_90")
      .optional(),
    longitude: z.coerce
      .number({ error: "LONGITUDE_MUST_BE_NUMBER" })
      .min(-180, "LONGITUDE_MIN_-180")
      .max(180, "LONGITUDE_MAX_180")
      .optional(),
  })
  .refine(
    (data) => {
      if (data.status !== PetStatus.SAFE) {
        return (
          data.latitude !== undefined &&
          data.longitude !== undefined &&
          data.latitude !== null &&
          data.longitude !== null
        );
      }

      return true;
    },
    {
      error: "COORDINATES_REQUIRED_FOR_NON_SAFE_STATUS",
      path: ["latitude", "longitude"],
    }
  ) satisfies ZodType<UpdateStatusPetDto>;
