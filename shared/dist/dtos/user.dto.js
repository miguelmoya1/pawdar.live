"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserDtoSchema = exports.UpdateUserDtoSchema = exports.CreateUserDtoSchema = void 0;
const zod_1 = __importDefault(require("zod"));
const user_constants_1 = require("../constants/user.constants");
exports.CreateUserDtoSchema = zod_1.default.object({
    name: zod_1.default
        .string({ error: "NAME_MUST_BE_STRING" })
        .min(2, { error: "NAME_TOO_SHORT" })
        .max(100, { error: "NAME_TOO_LONG" }),
    email: zod_1.default.email({ error: "INVALID_EMAIL" }),
});
exports.UpdateUserDtoSchema = exports.CreateUserDtoSchema.partial().extend({
    role: user_constants_1.UserRoleSchema.optional(),
});
exports.UserDtoSchema = exports.CreateUserDtoSchema.extend({
    id: zod_1.default.uuidv4({ error: "INVALID_UUID" }),
    uid: zod_1.default.string({ error: "UID_MUST_BE_STRING" }),
    role: user_constants_1.UserRoleSchema,
    createdAt: zod_1.default.date({ error: "INVALID_DATE" }),
    updatedAt: zod_1.default.date({ error: "INVALID_DATE" }),
    deletedAt: zod_1.default.date({ error: "INVALID_DATE" }).nullable().optional(),
});
