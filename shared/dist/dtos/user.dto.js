"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateUserDtoSchema = exports.UserDtoSchema = void 0;
const zod_1 = __importDefault(require("zod"));
const user_constants_1 = require("../constants/user.constants");
exports.UserDtoSchema = zod_1.default.object({
    id: zod_1.default.uuidv4({ error: "INVALID_UUID" }),
    name: zod_1.default.string({ error: "NAME_MUST_BE_STRING" }),
    fcmTokens: zod_1.default.array(zod_1.default.string({ error: "FCM_TOKEN_MUST_BE_STRING" })),
    email: zod_1.default.email({ error: "INVALID_EMAIL" }),
    uid: zod_1.default.string({ error: "UID_MUST_BE_STRING" }),
    role: user_constants_1.UserRoleSchema,
    createdAt: zod_1.default.date({ error: "INVALID_DATE" }),
    updatedAt: zod_1.default.date({ error: "INVALID_DATE" }),
    deletedAt: zod_1.default.date({ error: "INVALID_DATE" }).nullable(),
});
exports.UpdateUserDtoSchema = exports.UserDtoSchema.pick({
    name: true,
    fcmTokens: true,
}).partial();
