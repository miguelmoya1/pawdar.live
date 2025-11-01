// Re-export from shared models
export { ReportEntity, mapReportDocToEntity } from '@/shared/models';
export type { CreateReportDto } from '@pawdar/shared';

// Data access services
export * from './data-access/create-report.service.contract';
