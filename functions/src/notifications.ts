import { logger } from 'firebase-functions/v2';
import { HttpsError, onCall } from 'firebase-functions/v2/https';
import { checkPetQuarantine } from './triggers/check-pet-quarantine';
import { notifySightingCreated } from './triggers/notify-sighting-created';
import {
  dismissReportAndDecrementCount,
  resolveReportRemove,
  restorePetFully,
} from './triggers/resolve-report';

/**
 * HTTP callable function to notify pet owner when a sighting is created
 * Called from frontend after Data Connect CreateSighting mutation
 */
export const onSightingCreated = onCall({ cors: true }, async (request) => {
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
});

/**
 * HTTP callable function to check if pet should be quarantined after a report
 * Called from frontend after Data Connect CreateReport mutation
 */
export const onReportCreated = onCall({ cors: true }, async (request) => {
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
});

/**
 * HTTP callable function to resolve a report by removing the pet
 * Admin only - archives the pet and notifies owner
 */
export const onReportResolveRemove = onCall({ cors: true }, async (request) => {
  // Require authentication
  if (!request.auth) {
    throw new HttpsError('unauthenticated', 'User must be authenticated');
  }

  // TODO: Check if user is admin
  // const userRole = request.auth.token.role;
  // if (userRole !== 'ADMIN') {
  //   throw new HttpsError('permission-denied', 'Only admins can resolve reports');
  // }

  const { reportId, petId, note } = request.data;

  if (!reportId || !petId) {
    throw new HttpsError('invalid-argument', 'reportId and petId are required');
  }

  logger.info('Resolving report by removing pet', {
    reportId,
    petId,
    note,
    adminId: request.auth.uid,
  });

  try {
    await resolveReportRemove(reportId, petId, note || null);
    return { success: true };
  } catch (error) {
    logger.error('Failed to resolve report', { reportId, petId, error });
    throw new HttpsError('internal', 'Failed to resolve report');
  }
});

/**
 * HTTP callable function to dismiss a report
 * Admin only - marks report as false positive and decrements count
 */
export const onReportDismiss = onCall({ cors: true }, async (request) => {
  // Require authentication
  if (!request.auth) {
    throw new HttpsError('unauthenticated', 'User must be authenticated');
  }

  // TODO: Check if user is admin
  // const userRole = request.auth.token.role;
  // if (userRole !== 'ADMIN') {
  //   throw new HttpsError('permission-denied', 'Only admins can dismiss reports');
  // }

  const { reportId, petId } = request.data;

  if (!reportId || !petId) {
    throw new HttpsError('invalid-argument', 'reportId and petId are required');
  }

  logger.info('Dismissing report', {
    reportId,
    petId,
    adminId: request.auth.uid,
  });

  try {
    await dismissReportAndDecrementCount(reportId, petId);
    return { success: true };
  } catch (error) {
    logger.error('Failed to dismiss report', { reportId, petId, error });
    throw new HttpsError('internal', 'Failed to dismiss report');
  }
});

/**
 * HTTP callable function to restore a pet
 * Admin only - clears review status and report count
 */
export const onPetRestore = onCall({ cors: true }, async (request) => {
  // Require authentication
  if (!request.auth) {
    throw new HttpsError('unauthenticated', 'User must be authenticated');
  }

  // TODO: Check if user is admin
  // const userRole = request.auth.token.role;
  // if (userRole !== 'ADMIN') {
  //   throw new HttpsError('permission-denied', 'Only admins can restore pets');
  // }

  const { petId } = request.data;

  if (!petId) {
    throw new HttpsError('invalid-argument', 'petId is required');
  }

  logger.info('Restoring pet', {
    petId,
    adminId: request.auth.uid,
  });

  try {
    await restorePetFully(petId);
    return { success: true };
  } catch (error) {
    logger.error('Failed to restore pet', { petId, error });
    throw new HttpsError('internal', 'Failed to restore pet');
  }
});
