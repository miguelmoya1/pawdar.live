import { ReportEntity, type Report } from "../models/report.model";

const isReport = (obj: unknown): obj is Report => {
  if (typeof obj !== "object" || obj === null) {
    return false;
  }

  const necessaryFields = ["petId"];

  for (const field of necessaryFields) {
    if (!(field in obj)) {
      return false;
    }
  }

  return true;
};

export const mapDataToReport = (data: unknown) => {
  if (!isReport(data)) {
    return undefined;
  }

  return ReportEntity.create(data);
};
