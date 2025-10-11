/**
 * Firebase Cloud Functions for Data Connect
 *
 * These functions handle business logic that cannot be done in Data Connect mutations:
 * - Push notifications
 * - External API calls
 * - Storage cleanup
 * - Complex validation
 */

import { setGlobalOptions } from 'firebase-functions/v2';
import { onSchedule } from 'firebase-functions/v2/scheduler';
import { onDailyOrphanImageCleanup } from './triggers/on-daily-orphan-image-cleanup';

setGlobalOptions({ region: 'europe-west1', maxInstances: 10 });

/**
 * Daily cleanup at 03:00 UTC to remove orphaned images in Storage under /users/userId/pets/petId/images
 * This is still needed as Data Connect does not manage Storage files.
 */
export const dailyOrphanImageCleanup = onSchedule(
  '0 3 * * *',
  async () => await onDailyOrphanImageCleanup(),
);

/**
 * TODO: Implement Data Connect triggers
 *
 * With Data Connect, we need to use a different approach:
 *
 * Option 1: Use Firebase Extensions (when available)
 * - Install Data Connect trigger extensions
 * - Configure them to call these Cloud Functions
 *
 * Option 2: Use scheduled functions that poll Data Connect
 * - Query for new sightings/reports since last check
 * - Process them and mark as processed
 *
 * Option 3: Use Eventarc (more complex)
 * - Set up Eventarc triggers for Data Connect mutations
 * - Route events to Cloud Functions
 *
 * For now, we'll implement Option 2 (polling) for critical notifications
 */

// Example of polling approach (commented out until needed):
/*
import { executeQuery } from '@dataconnect/generated';
import { onSchedule } from 'firebase-functions/v2/scheduler';

export const processSightingNotifications = onSchedule(
  'every 5 minutes',
  async () => {
    // Query for sightings created in last 5 minutes that haven't been notified
    const { data } = await executeQuery(getRecentSightingsRef({
      since: new Date(Date.now() - 5 * 60 * 1000).toISOString()
    }));

    for (const sighting of data.sightings) {
      await sendSightingNotification(sighting);
    }
  }
);
*/
