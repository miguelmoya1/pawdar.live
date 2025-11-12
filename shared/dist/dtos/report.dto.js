"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateReportDtoSchema = exports.ReportDtoSchema = void 0;
const zod_1 = __importDefault(require("zod"));
const report_constants_1 = require("../constants/report.constants");
exports.ReportDtoSchema = zod_1.default.object({
    id: zod_1.default.string(),
    petId: zod_1.default.string(),
    reason: report_constants_1.ReportReasonSchema,
    message: zod_1.default.string(),
    reporterId: zod_1.default.string(),
    createdAt: zod_1.default.date(),
    resolutionStatus: report_constants_1.ReportResolutionStatusSchema.nullable().optional(),
    resolutionNote: zod_1.default.string().nullable().optional(),
});
exports.CreateReportDtoSchema = exports.ReportDtoSchema.pick({
    petId: true,
    reason: true,
    message: true,
}).partial();
