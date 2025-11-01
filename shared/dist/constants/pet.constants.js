"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PetStatus = exports.PetStatusSchema = exports.PetSize = exports.PetSizeSchema = exports.PetSex = exports.PetSexSchema = exports.PetType = exports.PetTypeSchema = void 0;
const zod_1 = __importDefault(require("zod"));
exports.PetTypeSchema = zod_1.default.enum(["DOG", "CAT", "BIRD", "RODENT", "OTHER"]);
exports.PetType = exports.PetTypeSchema.enum;
exports.PetSexSchema = zod_1.default.enum(["MALE", "FEMALE"]);
exports.PetSex = exports.PetSexSchema.enum;
exports.PetSizeSchema = zod_1.default.enum(["SMALL", "MEDIUM", "LARGE"]);
exports.PetSize = exports.PetSizeSchema.enum;
exports.PetStatusSchema = zod_1.default.enum([
    "MISSING",
    "FOUND",
    "SAFE",
    "ARCHIVED_BY_MODERATOR",
]);
exports.PetStatus = exports.PetStatusSchema.enum;
