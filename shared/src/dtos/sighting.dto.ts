import z, { ZodType } from "zod";

export type CreateSightingDto = {
  petId: string;
  message: string;
  latitude: number;
  longitude: number;
};

export const CreateSightingDtoSchema = z.object({
  petId: z.string({ message: "PET_ID_REQUIRED" }),
  message: z
    .string({ message: "MESSAGE_REQUIRED" })
    .min(10, { message: "MESSAGE_TOO_SHORT" })
    .max(500, { message: "MESSAGE_TOO_LONG" }),
  latitude: z.number({ message: "LATITUDE_REQUIRED" }),
  longitude: z.number({ message: "LONGITUDE_REQUIRED" }),
}) satisfies ZodType<CreateSightingDto>;

export type SightingDto = CreateSightingDto & {
  id: string;
  userId: string;
  createdAt: Date;
};

export const SightingDtoSchema = CreateSightingDtoSchema.extend({
  id: z.string(),
  userId: z.string(),
  createdAt: z.date(),
}) satisfies ZodType<SightingDto>;
