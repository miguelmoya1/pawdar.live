import { onCall, HttpsError } from 'firebase-functions/v2/https';
import { logger } from 'firebase-functions/v2';
import { notifySightingCreated } from './triggers/notify-sighting-created';
import { checkPetQuarantine } from './triggers/check-pet-quarantine';

/**
 * HTTP callable function to notify pet owner when a sighting is created
 * Called from frontend after Data Connect CreateSighting mutation
 */
export const onSightingCreated = onCall(
  { cors: true },
  async (request) => {
    // Require authentication
    if (!request.auth) {
      throw new HttpsError('unauthenticated', 'User must be authenticated');
    }

    const { sightingId } = request.data;

    if (!sightingId) {
      throw new HttpsError('invalid-argument', 'sightingId is required');
    }

    logger.info('Processing sighting notification', {
      sightingId,
      userId: request.auth.uid,
    });

    try {
      await notifySightingCreated(sightingId);
      return { success: true };
    } catch (error) {
      logger.error('Failed to process sighting notification', { sightingId, error });
      throw new HttpsError('internal', 'Failed to send notification');
    }
  }
);

/**
 * HTTP callable function to check if pet should be quarantined after a report
 * Called from frontend after Data Connect CreateReport mutation
 */
export const onReportCreated = onCall(
  { cors: true },
  async (request) => {
    // Require authentication
    if (!request.auth) {
      throw new HttpsError('unauthenticated', 'User must be authenticated');
    }

    const { petId, reportId } = request.data;

    if (!petId || !reportId) {
      throw new HttpsError('invalid-argument', 'petId and reportId are required');
    }

    logger.info('Checking pet quarantine status', {
      petId,
      reportId,
      userId: request.auth.uid,
    });

    try {
      await checkPetQuarantine(petId, reportId);
      return { success: true };
    } catch (error) {
      logger.error('Failed to check pet quarantine', { petId, reportId, error });
      throw new HttpsError('internal', 'Failed to check quarantine status');
    }
  }
);
