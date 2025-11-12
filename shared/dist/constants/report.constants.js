"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReportResolutionStatus = exports.ReportResolutionStatusSchema = exports.ReportReason = exports.ReportReasonSchema = void 0;
const zod_1 = __importDefault(require("zod"));
exports.ReportReasonSchema = zod_1.default.enum([
    "spam",
    "inappropriate",
    "duplicate",
    "other",
]);
exports.ReportReason = exports.ReportReasonSchema.enum;
exports.ReportResolutionStatusSchema = zod_1.default.enum([
    "none",
    "dismissed",
    "removed",
]);
exports.ReportResolutionStatus = exports.ReportResolutionStatusSchema.enum;
