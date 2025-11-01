"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotificationDtoSchema = void 0;
const zod_1 = __importDefault(require("zod"));
exports.NotificationDtoSchema = zod_1.default.object({
    uid: zod_1.default.string(),
    type: zod_1.default.string(),
    message: zod_1.default.string(),
    createdAt: zod_1.default.date(),
    petId: zod_1.default.string().nullable(),
    isRead: zod_1.default.boolean().nullable(),
});
