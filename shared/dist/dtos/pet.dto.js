"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateStatusPetDtoSchema = exports.GetNearbyPetsSchema = exports.UpdatePetDtoSchema = exports.CreatePetDtoSchema = exports.PetDtoSchema = void 0;
const zod_1 = __importDefault(require("zod"));
const pet_constants_1 = require("../constants/pet.constants");
exports.PetDtoSchema = zod_1.default.object({
    id: zod_1.default.string({ error: "ID_MUST_BE_STRING" }),
    name: zod_1.default.string({ error: "NAME_MUST_BE_STRING" }),
    imagesUrl: zod_1.default.array(zod_1.default.string({ error: "IMAGE_URL_MUST_BE_STRING" })),
    birthDate: zod_1.default.date({ error: "BIRTHDATE_MUST_BE_DATE" }),
    type: pet_constants_1.PetTypeSchema,
    aiDescription: zod_1.default
        .string({ error: "AI_DESCRIPTION_MUST_BE_STRING" })
        .nullable(),
    aiTags: zod_1.default.array(zod_1.default.string({ error: "AI_TAGS_MUST_BE_STRING" })),
    description: zod_1.default.string({ error: "DESCRIPTION_MUST_BE_STRING" }).nullable(),
    breed: zod_1.default.string({ error: "BREED_MUST_BE_STRING" }).nullable(),
    color: zod_1.default.string({ error: "COLOR_MUST_BE_STRING" }).nullable(),
    sex: pet_constants_1.PetSexSchema.nullable(),
    size: pet_constants_1.PetSizeSchema.nullable(),
    status: pet_constants_1.PetStatusSchema,
    latitude: zod_1.default.number({ error: "LATITUDE_MUST_BE_NUMBER" }).nullable(),
    longitude: zod_1.default.number({ error: "LONGITUDE_MUST_BE_NUMBER" }).nullable(),
    reportCount: zod_1.default.number({ error: "REPORT_COUNT_MUST_BE_NUMBER" }).default(0),
    ownerId: zod_1.default.string({ error: "OWNER_ID_MUST_BE_STRING" }),
    owner: zod_1.default.object({
        id: zod_1.default.string({ error: "OWNER_ID_MUST_BE_STRING" }),
        name: zod_1.default.string({ error: "OWNER_NAME_MUST_BE_STRING" }),
    }),
    createdAt: zod_1.default.date({ error: "CREATED_AT_MUST_BE_DATE" }),
    updatedAt: zod_1.default.date({ error: "UPDATED_AT_MUST_BE_DATE" }),
    deletedAt: zod_1.default.date({ error: "DELETED_AT_MUST_BE_DATE" }).nullable(),
});
exports.CreatePetDtoSchema = exports.PetDtoSchema.pick({
    name: true,
    birthDate: true,
})
    .extend({
    imageUrl: zod_1.default.string({ error: "IMAGE_URL_MUST_BE_STRING" }),
})
    .required();
exports.UpdatePetDtoSchema = exports.PetDtoSchema.pick({
    name: true,
    imagesUrl: true,
    birthDate: true,
    description: true,
    breed: true,
    color: true,
    sex: true,
    size: true,
}).partial();
exports.GetNearbyPetsSchema = zod_1.default.object({
    latitude: zod_1.default.coerce
        .number({ error: "MUST_BE_NUMBER" })
        .min(-90, "INVALID_LATITUDE")
        .max(90, "INVALID_LATITUDE")
        .nullable()
        .optional(),
    longitude: zod_1.default.coerce
        .number({ error: "MUST_BE_NUMBER" })
        .min(-180, "INVALID_LONGITUDE")
        .max(180, "INVALID_LONGITUDE")
        .nullable()
        .optional(),
    radiusKm: zod_1.default.coerce
        .number({ error: "MUST_BE_NUMBER" })
        .max(20, "MAX_RADIUS_20")
        .positive("MUST_BE_POSITIVE")
        .optional()
        .default(5),
});
exports.UpdateStatusPetDtoSchema = zod_1.default
    .object({
    status: pet_constants_1.PetStatusSchema,
    latitude: zod_1.default.coerce
        .number({ error: "LATITUDE_MUST_BE_NUMBER" })
        .min(-90, "LATITUDE_MIN_-90")
        .max(90, "LATITUDE_MAX_90")
        .optional(),
    longitude: zod_1.default.coerce
        .number({ error: "LONGITUDE_MUST_BE_NUMBER" })
        .min(-180, "LONGITUDE_MIN_-180")
        .max(180, "LONGITUDE_MAX_180")
        .optional(),
})
    .refine((data) => {
    if (data.status !== pet_constants_1.PetStatus.SAFE) {
        return (data.latitude !== undefined &&
            data.longitude !== undefined &&
            data.latitude !== null &&
            data.longitude !== null);
    }
    return true;
}, {
    error: "COORDINATES_REQUIRED_FOR_NON_SAFE_STATUS",
    path: ["latitude", "longitude"],
});
