"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
/*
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
*/
