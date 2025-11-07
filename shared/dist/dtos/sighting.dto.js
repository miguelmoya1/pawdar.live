"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SightingDtoSchema = exports.CreateSightingDtoSchema = void 0;
const zod_1 = __importDefault(require("zod"));
exports.CreateSightingDtoSchema = zod_1.default.object({
    petId: zod_1.default.string({ message: "PET_ID_REQUIRED" }),
    message: zod_1.default
        .string({ message: "MESSAGE_REQUIRED" })
        .min(10, { message: "MESSAGE_TOO_SHORT" })
        .max(500, { message: "MESSAGE_TOO_LONG" }),
    latitude: zod_1.default.number({ message: "LATITUDE_REQUIRED" }),
    longitude: zod_1.default.number({ message: "LONGITUDE_REQUIRED" }),
});
exports.SightingDtoSchema = exports.CreateSightingDtoSchema.extend({
    id: zod_1.default.string(),
    userId: zod_1.default.string(),
    createdAt: zod_1.default.date(),
});
