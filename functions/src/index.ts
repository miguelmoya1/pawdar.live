// Configure emulator environment BEFORE any imports
if (process.env.DATA_CONNECT_EMULATOR_HOST) {
  // Disable SSL verification for emulator (uses HTTP, not HTTPS)
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';
  console.log(
    `🔧 Emulator mode: SSL verification disabled for ${process.env.DATA_CONNECT_EMULATOR_HOST}`,
  );
}

import { setGlobalOptions } from 'firebase-functions/v2';
import { onSchedule } from 'firebase-functions/v2/scheduler';
import { onDailyOrphanImageCleanup } from './triggers/on-daily-orphan-image-cleanup';

setGlobalOptions({ region: 'europe-west1', maxInstances: 10 });

/**
 * MIGRATION NOTE: Data Connect functions
 *
 * We've migrated from Firestore to Firebase Data Connect.
 * Most trigger-based functions are no longer needed because:
 *
 * 1. Geohash calculation - REMOVED (Data Connect uses SQL spatial queries)
 * 2. Location timestamp updates - REMOVED (handled in Data Connect mutations)
 * 3. Firestore document triggers - REMOVED (no longer using Firestore)
 *
 * For notifications and other reactive logic, we use HTTP callable functions
 * that the frontend calls after successful Data Connect mutations:
 * - onSightingCreated: Notifies pet owner when someone reports a sighting
 * - onReportCreated: Checks if pet should be quarantined based on report count
 */

/**
 * Daily cleanup at 03:00 UTC to remove orphaned images in Storage.
 * Scans /users/{userId}/pets/{petId}/images and removes files not referenced in Data Connect.
 */
export const dailyOrphanImageCleanup = onSchedule(
  '0 3 * * *',
  async () => await onDailyOrphanImageCleanup(),
);

// Export notification functions
export {
  onPetRestore,
  onReportCreated,
  onReportDismiss,
  onReportResolveRemove,
  onSightingCreated,
} from './notifications';
