"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateSightingDtoSchema = exports.SightingDtoSchema = void 0;
const zod_1 = __importDefault(require("zod"));
exports.SightingDtoSchema = zod_1.default.object({
    id: zod_1.default.string(),
    userId: zod_1.default.string(),
    createdAt: zod_1.default.date(),
    petId: zod_1.default.string(),
    message: zod_1.default
        .string({ message: "MESSAGE_REQUIRED" })
        .min(10, { message: "MESSAGE_TOO_SHORT" })
        .max(500, { message: "MESSAGE_TOO_LONG" }),
    latitude: zod_1.default.number({ message: "LATITUDE_REQUIRED" }),
    longitude: zod_1.default.number({ message: "LONGITUDE_REQUIRED" }),
});
exports.CreateSightingDtoSchema = exports.SightingDtoSchema.pick({
    petId: true,
    message: true,
    latitude: true,
    longitude: true,
}).partial();
