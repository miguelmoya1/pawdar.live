"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReportDtoSchema = exports.CreateReportDtoSchema = void 0;
const zod_1 = __importDefault(require("zod"));
const report_constants_1 = require("../constants/report.constants");
exports.CreateReportDtoSchema = zod_1.default.object({
    petId: zod_1.default.string({ message: "PET_ID_REQUIRED" }),
    reason: report_constants_1.ReportReasonSchema,
    message: zod_1.default
        .string({ message: "MESSAGE_REQUIRED" })
        .min(10, { message: "MESSAGE_TOO_SHORT" })
        .max(500, { message: "MESSAGE_TOO_LONG" }),
});
exports.ReportDtoSchema = exports.CreateReportDtoSchema.extend({
    id: zod_1.default.string(),
    reporterId: zod_1.default.string(),
    createdAt: zod_1.default.date(),
    resolutionStatus: zod_1.default
        .enum(["none", "dismissed", "removed"])
        .nullable()
        .optional(),
    resolutionNote: zod_1.default.string().nullable().optional(),
});
