"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotificationDtoSchema = void 0;
const zod_1 = __importDefault(require("zod"));
exports.NotificationDtoSchema = zod_1.default.object({
    id: zod_1.default.uuidv4({ error: "ID_MUST_BE_UUID_V4" }),
    type: zod_1.default.string({ error: "TYPE_MUST_BE_STRING" }),
    message: zod_1.default.string({ error: "MESSAGE_MUST_BE_STRING" }),
    createdAt: zod_1.default.date({ error: "CREATED_AT_MUST_BE_DATE" }),
    petId: zod_1.default.string({ error: "PET_ID_MUST_BE_STRING" }).nullable(),
    isRead: zod_1.default.boolean({ error: "IS_READ_MUST_BE_BOOLEAN" }).nullable(),
});
