// Re-export guard from core
export { isAdminFn } from '@/core/guards';

export {
  ADMIN_MODERATION_SERVICE,
  ADMIN_REPORTS_SERVICE,
  type AdminModerationService,
  type AdminReportItem,
  type AdminReportsService,
  type ModerationPetItem,
} from './data-access';
