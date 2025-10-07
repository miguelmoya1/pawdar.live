import { QueryDocumentSnapshot, Timestamp } from '@angular/fire/firestore';
import { ReportEntity } from '../entities/report.entity';

export type FirestoreReport = {
  reporterId: string;
  reporterName: string;
  reason: string;
  message?: string;
  createdAt: Timestamp;
  petId?: string; // present in global collection
  resolution?: { status: 'none' | 'dismissed' | 'removed'; note?: string };
};

export const mapCreateReportToFirestore = (input: {
  reporterId: string;
  reporterName: string;
  reason: string;
  message?: string;
}) => {
  const base = {
    reporterId: input.reporterId,
    reporterName: input.reporterName,
    reason: input.reason,
    createdAt: Timestamp.now(),
  } as Partial<FirestoreReport>;

  if (input.message && input.message.trim().length > 0) {
    base.message = input.message.trim();
  }

  return base as FirestoreReport;
};

export const mapReportDocToEntity = (
  doc: QueryDocumentSnapshot<FirestoreReport>,
) => {
  const data = doc.data();
  const createdAt = data.createdAt as Timestamp;
  const petId = data.petId as string;

  return ReportEntity.from({
    uid: doc.id,
    petId,
    reporterId: data.reporterId,
    reporterName: data.reporterName ?? 'Anonymous',
    reason: data.reason ?? 'unknown',
    message: data.message,
    createdAt,
    resolution: data.resolution,
  });
};
