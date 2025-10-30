// Re-export guard from core
export { isAdminFn } from '@/core/guards';

export {
  ADMIN_REPORTS_SERVICE,
  AdminModerationServiceImpl,
  type AdminModerationService,
  type AdminReportItem,
  type AdminReportsService,
  type ModerationPetItem,
} from './data-access';
