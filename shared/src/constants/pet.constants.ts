import z from "zod";

export const PetTypeSchema = z.enum(["DOG", "CAT", "BIRD", "RODENT", "OTHER"]);
export type PetType = z.infer<typeof PetTypeSchema>;
export const PetType = PetTypeSchema.enum;

export const PetSexSchema = z.enum(["MALE", "FEMALE"]);
export type PetSex = z.infer<typeof PetSexSchema>;
export const PetSex = PetSexSchema.enum;

export const PetSizeSchema = z.enum(["SMALL", "MEDIUM", "LARGE"]);
export type PetSize = z.infer<typeof PetSizeSchema>;
export const PetSize = PetSizeSchema.enum;

export const PetStatusSchema = z.enum([
  "MISSING",
  "FOUND",
  "SAFE",
  "ARCHIVED_BY_MODERATOR",
]);
export type PetStatus = z.infer<typeof PetStatusSchema>;
export const PetStatus = PetStatusSchema.enum;
