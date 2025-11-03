"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PetDtoSchema = exports.UpdatePetDtoSchema = exports.CreatePetDtoSchema = exports.GeoPointSchema = void 0;
const zod_1 = __importDefault(require("zod"));
const pet_constants_1 = require("../constants/pet.constants");
// GeoPoint schema for location
exports.GeoPointSchema = zod_1.default.object({
    lat: zod_1.default.number().min(-90).max(90),
    lng: zod_1.default.number().min(-180).max(180),
});
// Create Pet DTO
exports.CreatePetDtoSchema = zod_1.default.object({
    name: zod_1.default
        .string({ message: "NAME_REQUIRED" })
        .min(1, { message: "NAME_TOO_SHORT" })
        .max(100, { message: "NAME_TOO_LONG" }),
    birthDate: zod_1.default.string({ message: "BIRTH_DATE_REQUIRED" }),
    breed: zod_1.default.string().nullable(),
    sex: pet_constants_1.PetSexSchema,
    color: zod_1.default.string().nullable(),
    size: pet_constants_1.PetSizeSchema,
    type: pet_constants_1.PetTypeSchema,
    description: zod_1.default
        .string({ message: "DESCRIPTION_REQUIRED" })
        .min(10, { message: "DESCRIPTION_TOO_SHORT" })
        .max(500, { message: "DESCRIPTION_TOO_LONG" }),
});
// Update Pet DTO
exports.UpdatePetDtoSchema = zod_1.default.object({
    ownerId: zod_1.default.string().nullable().optional(),
    name: zod_1.default.string().nullable().optional(),
    birthDate: zod_1.default.string().nullable().optional(),
    breed: zod_1.default.string().nullable().optional(),
    sex: pet_constants_1.PetSexSchema.nullable().optional(),
    color: zod_1.default.string().nullable().optional(),
    size: pet_constants_1.PetSizeSchema.nullable().optional(),
    type: pet_constants_1.PetTypeSchema.nullable().optional(),
    description: zod_1.default.string().nullable().optional(),
    imagesUrl: zod_1.default.array(zod_1.default.string()).nullable().optional(),
    status: pet_constants_1.PetStatusSchema.nullable().optional(),
    isUnderReview: zod_1.default.boolean().nullable().optional(),
    location: exports.GeoPointSchema.nullable().optional(),
});
// Pet DTO (full)
exports.PetDtoSchema = exports.CreatePetDtoSchema.extend({
    id: zod_1.default.string(),
    ownerId: zod_1.default.string(),
    owner: zod_1.default.object({
        uid: zod_1.default.string(),
        name: zod_1.default.string(),
    }),
    imagesUrl: zod_1.default.array(zod_1.default.string()),
    status: pet_constants_1.PetStatusSchema,
    isUnderReview: zod_1.default.boolean(),
    location: exports.GeoPointSchema.nullable(),
    reportCount: zod_1.default.number(),
    createdAt: zod_1.default.date(),
    updatedAt: zod_1.default.date(),
});
