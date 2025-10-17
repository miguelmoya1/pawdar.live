import { setGlobalOptions } from 'firebase-functions/v2';
import { onSchedule } from 'firebase-functions/v2/scheduler';
import { onDailyOrphanImageCleanup } from './triggers/on-daily-orphan-image-cleanup';

setGlobalOptions({ region: 'europe-west1', maxInstances: 10 });

export const dailyOrphanImageCleanup = onSchedule(
  '0 3 * * *',
  async () => await onDailyOrphanImageCleanup(),
);

export {
  onPetRestore,
  onReportCreated,
  onReportDismiss,
  onReportResolveRemove,
  onSightingCreated,
} from './notifications';
