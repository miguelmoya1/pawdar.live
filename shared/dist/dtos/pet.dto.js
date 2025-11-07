"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateStatusPetDtoSchema = exports.GetNearbyPetsSchema = exports.PetDtoSchema = exports.UpdatePetDtoSchema = exports.CreatePetDtoSchema = void 0;
const zod_1 = __importDefault(require("zod"));
const pet_constants_1 = require("../constants/pet.constants");
exports.CreatePetDtoSchema = zod_1.default.object({
    name: zod_1.default
        .string({ error: "NAME_MUST_BE_STRING" })
        .min(2, { error: "NAME_TOO_SHORT" })
        .max(100, { error: "NAME_TOO_LONG" }),
    imagesUrl: zod_1.default
        .array(zod_1.default.url({ error: "INVALID_URL" }))
        .length(1, { error: "AT_LEAST_ONE_IMAGE" }),
    birthDate: zod_1.default.coerce.date({ error: "BIRTHDATE_MUST_BE_DATE" }),
});
exports.UpdatePetDtoSchema = exports.CreatePetDtoSchema.extend({
    description: zod_1.default
        .string({ error: "DESCRIPTION_MUST_BE_STRING" })
        .min(10, { error: "DESCRIPTION_TOO_SHORT" })
        .max(1000, { error: "DESCRIPTION_TOO_LONG" })
        .optional(),
    breed: zod_1.default
        .string({ error: "BREED_MUST_BE_STRING" })
        .min(2, { error: "BREED_TOO_SHORT" })
        .optional(),
    color: zod_1.default
        .string({ error: "COLOR_MUST_BE_STRING" })
        .min(2, { error: "COLOR_TOO_SHORT" })
        .optional(),
    sex: pet_constants_1.PetSexSchema.optional(),
    size: pet_constants_1.PetSizeSchema.optional(),
    type: pet_constants_1.PetTypeSchema.optional(),
});
exports.PetDtoSchema = exports.CreatePetDtoSchema.extend({
    id: zod_1.default.string({ error: "ID_MUST_BE_STRING" }),
    status: pet_constants_1.PetStatusSchema.default(pet_constants_1.PetStatus.SAFE),
    latitude: zod_1.default.number({ error: "LATITUDE_MUST_BE_NUMBER" }).optional(),
    longitude: zod_1.default.number({ error: "LONGITUDE_MUST_BE_NUMBER" }).optional(),
    reportCount: zod_1.default
        .number({ error: "REPORT_COUNT_MUST_BE_NUMBER" })
        .min(0)
        .optional(),
    ownerId: zod_1.default.string({ error: "OWNER_ID_MUST_BE_STRING" }),
    owner: zod_1.default.object({
        id: zod_1.default.string({ error: "OWNER_ID_MUST_BE_STRING" }),
        name: zod_1.default.string({ error: "OWNER_NAME_MUST_BE_STRING" }),
    }),
    createdAt: zod_1.default.date({ error: "CREATED_AT_MUST_BE_DATE" }),
    updatedAt: zod_1.default.date({ error: "UPDATED_AT_MUST_BE_DATE" }),
    deletedAt: zod_1.default.date({ error: "DELETED_AT_MUST_BE_DATE" }).nullable().optional(),
});
exports.GetNearbyPetsSchema = zod_1.default.object({
    latitude: zod_1.default.coerce
        .number({ error: "MUST_BE_NUMBER" })
        .min(-90, "INVALID_LATITUDE")
        .max(90, ""),
    longitude: zod_1.default.coerce
        .number({ error: "MUST_BE_NUMBER" })
        .min(-180, "INVALID_LONGITUDE")
        .max(180, "INVALID_LONGITUDE"),
    radiusKm: zod_1.default.coerce
        .number({ error: "MUST_BE_NUMBER" })
        .positive("MUST_BE_POSITIVE")
        .max(20, "MAX_RADIUS_20")
        .optional()
        .default(5),
});
exports.UpdateStatusPetDtoSchema = zod_1.default
    .object({
    status: pet_constants_1.PetStatusSchema,
    latitude: zod_1.default
        .number({ error: "LATITUDE_MUST_BE_NUMBER" })
        .min(-90, { error: "INVALID_LATITUDE" })
        .max(90, { error: "INVALID_LATITUDE" })
        .optional(),
    longitude: zod_1.default
        .number({ error: "LONGITUDE_MUST_BE_NUMBER" })
        .min(-180, { error: "INVALID_LONGITUDE" })
        .max(180, { error: "INVALID_LONGITUDE" })
        .optional(),
})
    .refine((data) => {
    if (data.status !== pet_constants_1.PetStatus.SAFE) {
        return data.latitude !== undefined && data.longitude !== undefined;
    }
    return true;
}, {
    error: "COORDINATES_REQUIRED_FOR_NON_SAFE_STATUS",
    path: ["latitude", "longitude"],
});
