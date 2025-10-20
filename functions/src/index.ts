import { setGlobalOptions } from 'firebase-functions/v2';
import { onSchedule } from 'firebase-functions/v2/scheduler';
import { onDailyOrphanImageCleanup } from './triggers/on-daily-orphan-image-cleanup';
import { onDailyNotificationsCleanup } from './triggers/on-daily-notifications-cleanup';

setGlobalOptions({ region: 'europe-west1', maxInstances: 10 });

export const dailyOrphanImageCleanup = onSchedule(
  '0 3 * * *',
  async () => await onDailyOrphanImageCleanup(),
);

// Daily cleanup of notifications older than 7 days
// Runs at 2:00 AM Europe/Madrid time to avoid peak usage hours
export const dailyNotificationsCleanup = onSchedule(
  {
    schedule: '0 2 * * *',
    timeZone: 'Europe/Madrid',
  },
  async () => await onDailyNotificationsCleanup(),
);

export {
  onPetRestore,
  onReportCreated,
  onReportDismiss,
  onReportResolveRemove,
  onSightingCreated,
} from './notifications';
