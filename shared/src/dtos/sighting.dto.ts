import z from "zod";
import { GeoPointSchema } from "./pet.dto";

export const CreateSightingDtoSchema = z.object({
  petId: z.string({ message: "PET_ID_REQUIRED" }),
  message: z
    .string({ message: "MESSAGE_REQUIRED" })
    .min(10, { message: "MESSAGE_TOO_SHORT" })
    .max(500, { message: "MESSAGE_TOO_LONG" }),
  location: GeoPointSchema,
});

export type CreateSightingDto = z.infer<typeof CreateSightingDtoSchema>;

export const SightingDtoSchema = CreateSightingDtoSchema.extend({
  id: z.string(),
  userId: z.string(),
  createdAt: z.date(),
});

export type SightingDto = z.infer<typeof SightingDtoSchema>;
