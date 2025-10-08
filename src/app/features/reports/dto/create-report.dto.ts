export type CreateReportDto = {
  petId: string;
  reason: 'spam' | 'inappropriate' | 'duplicate' | 'other';
  message: string;
};
