export type SightingDto = {
  id: string;
  petId: string;
  message: string;
  latitude: number;
  longitude: number;
  userId: string;
  user?: {
    id: string;
    name: string;
    image: string | null;
  };
  createdAt: Date;
};

export type CreateSightingDto = Partial<
  Pick<SightingDto, 'petId' | 'message' | 'latitude' | 'longitude'>
>;

/*
export const SightingDtoSchema = z.object({
  id: z.string(),
  userId: z.string(),
  createdAt: z.date(),
  petId: z.string(),
  message: z
    .string({ message: "MESSAGE_REQUIRED" })
    .min(10, { message: "MESSAGE_TOO_SHORT" })
    .max(500, { message: "MESSAGE_TOO_LONG" }),
  latitude: z.number({ message: "LATITUDE_REQUIRED" }),
  longitude: z.number({ message: "LONGITUDE_REQUIRED" }),
}) satisfies ZodType<SightingDto>;

export const CreateSightingDtoSchema = SightingDtoSchema.pick({
  petId: true,
  message: true,
  latitude: true,
  longitude: true,
}).partial() satisfies ZodType<CreateSightingDto>;
*/
