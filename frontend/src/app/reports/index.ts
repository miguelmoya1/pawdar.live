// Re-export from shared models
export type { CreateReportDto } from '@/shared/models';
export { ReportEntity } from '@/shared/models';
export { mapReportDocToEntity } from '@/shared/models';

// Data access services
export * from './data-access/create-report.service.contract';
