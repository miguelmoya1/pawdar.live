import { QueryDocumentSnapshot, Timestamp } from '@angular/fire/firestore';
import { ReportEntity } from '../entities/report.entity';

export type FirestoreReport = {
  reporterId: string;
  reason: string;
  message?: string;
  createdAt: Timestamp;
  petId?: string; // present in global collection
  resolution?: { status: 'none' | 'dismissed' | 'removed'; note?: string };
};

interface CreateReportInput {
  reporterId: string;
  reason: string;
  message?: string;
}

const isCreateReportInput = (obj: unknown): obj is CreateReportInput => {
  return (
    typeof obj === 'object' &&
    obj !== null &&
    'reporterId' in obj &&
    typeof obj.reporterId === 'string' &&
    'reason' in obj &&
    typeof obj.reason === 'string'
  );
};

export const mapCreateReportToFirestore = (input: unknown) => {
  if (!isCreateReportInput(input)) {
    throw new TypeError('INVALID_CREATE_REPORT_INPUT');
  }

  const base = {
    reporterId: input.reporterId,
    reason: input.reason,
    createdAt: Timestamp.now(),
  } as Partial<FirestoreReport>;

  if (input.message && input.message.trim().length > 0) {
    base.message = input.message.trim();
  }

  return base as FirestoreReport;
};

export const mapReportDocToEntity = (doc: QueryDocumentSnapshot<FirestoreReport>) => {
  const data = doc.data();
  const createdAt = data.createdAt as Timestamp;
  const petId = data.petId as string;

  return ReportEntity.from({
    uid: doc.id,
    petId,
    reporter: {
      id: data.reporterId,
      username: 'Anonymous', // Firestore legacy data doesn't have username
    },
    reason: data.reason ?? 'unknown',
    message: data.message ?? null,
    createdAt,
    resolution: data.resolution
      ? {
          status: data.resolution.status,
          note: data.resolution.note ?? null,
        }
      : null,
  });
};
