"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserRole = exports.UserRoleSchema = void 0;
const zod_1 = __importDefault(require("zod"));
exports.UserRoleSchema = zod_1.default.enum(["USER", "ADMIN"]);
// Export enum values for runtime usage
exports.UserRole = exports.UserRoleSchema.enum;
