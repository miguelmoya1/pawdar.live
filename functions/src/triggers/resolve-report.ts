import { logger } from 'firebase-functions';
import {
  archivePetByModerator,
  createNotification,
  dismissReport,
  getPetReportCount,
  markArchivedNotificationSent,
  markRestoredNotificationSent,
  resolveReportAsRemoved,
  restorePet,
  updatePetReportCount,
} from '../data/dataconnect';
import { sendMulticast } from '../data/push.repository';

const NOTIFICATION_COOLDOWN_MS = 60 * 60 * 1000; // 1 hour cooldown

/**
 * Resolves a report by removing the pet (archives it)
 * Called by admin from the admin panel
 */
export const resolveReportRemove = async (reportId: string, petId: string, note: string | null) => {
  try {
    logger.info('Resolving report by removing pet', { reportId, petId, note });

    // Archive the pet
    await archivePetByModerator({ petId });

    // Mark report as resolved
    await resolveReportAsRemoved({ reportId, note: note || null });

    // Get pet info to notify owner
    const { data } = await getPetReportCount({ petId });
    const pet = data.pet;

    if (!pet) {
      logger.warn('Pet not found after archiving', { petId });
      return;
    }

    // Check if we already sent a notification recently (deduplication)
    const lastNotificationTime = pet.lastArchivedNotificationAt
      ? new Date(pet.lastArchivedNotificationAt).getTime()
      : 0;
    const timeSinceLastNotification = Date.now() - lastNotificationTime;

    if (timeSinceLastNotification < NOTIFICATION_COOLDOWN_MS) {
      logger.info('Skipping archive notification due to cooldown', {
        petId,
        timeSinceLastNotification,
        cooldownMs: NOTIFICATION_COOLDOWN_MS,
      });
      return;
    }

    // Notify pet owner
    const owner = pet.owner;
    const tokens = (owner.fcmTokens || []).filter((t: string) => t && t.length > 0);

    if (tokens.length > 0) {
      await sendMulticast({
        tokens,
        notification: {
          title: 'Mascota archivada',
          body: `${pet.name} ha sido archivada por un moderador. ${note || ''}`,
        },
        data: {
          type: 'pet_archived',
          petId: pet.id,
          click_action: 'FLUTTER_NOTIFICATION_CLICK',
        },
      });

      logger.info('Archive notification sent via FCM', {
        petId,
        ownerId: owner.id,
        tokensCount: tokens.length,
      });
    }

    // Create in-app notification
    await createNotification({
      recipientId: owner.id,
      type: 'pet_archived',
      message: `${pet.name} ha sido archivada por un moderador. ${note || 'Contacta con soporte si tienes dudas.'}`,
      petId: pet.id,
    });

    // Mark notification as sent to prevent spam
    await markArchivedNotificationSent({ petId });

    logger.info('Report resolved and pet archived', { reportId, petId });
  } catch (error) {
    logger.error('Error resolving report', { reportId, petId, error });
    throw error;
  }
};

/**
 * Dismisses a report (marks as false positive)
 * Called by admin from the admin panel
 */
export const dismissReportAndDecrementCount = async (reportId: string, petId: string) => {
  try {
    logger.info('Dismissing report', { reportId, petId });

    // Dismiss the report
    await dismissReport({ reportId });

    // Get current report count
    const { data } = await getPetReportCount({ petId });
    const pet = data.pet;

    if (!pet) {
      logger.warn('Pet not found for report dismissal', { petId });
      return;
    }

    // Decrement report count (but not below 0)
    const newReportCount = Math.max(0, pet.reportCount - 1);
    await updatePetReportCount({ petId, reportCount: newReportCount });

    logger.info('Report dismissed and count decremented', {
      reportId,
      petId,
      oldCount: pet.reportCount,
      newCount: newReportCount,
    });
  } catch (error) {
    logger.error('Error dismissing report', { reportId, petId, error });
    throw error;
  }
};

/**
 * Restores a pet (clears review status and report count)
 * Called by admin from the admin panel
 */
export const restorePetFully = async (petId: string) => {
  try {
    logger.info('Restoring pet', { petId });

    // Get pet info before restoring
    const { data } = await getPetReportCount({ petId });
    const pet = data.pet;

    if (!pet) {
      logger.warn('Pet not found for restoration', { petId });
      return;
    }

    // Check if we already sent a notification recently (deduplication)
    const lastNotificationTime = pet.lastRestoredNotificationAt
      ? new Date(pet.lastRestoredNotificationAt).getTime()
      : 0;
    const timeSinceLastNotification = Date.now() - lastNotificationTime;

    if (timeSinceLastNotification < NOTIFICATION_COOLDOWN_MS) {
      logger.info('Skipping restore notification due to cooldown', {
        petId,
        timeSinceLastNotification,
        cooldownMs: NOTIFICATION_COOLDOWN_MS,
      });
      return;
    }

    // Restore the pet
    await restorePet({ petId });

    // Notify pet owner
    const owner = pet.owner;
    const tokens = (owner.fcmTokens || []).filter((t: string) => t && t.length > 0);

    if (tokens.length > 0) {
      await sendMulticast({
        tokens,
        notification: {
          title: 'Mascota restaurada',
          body: `${pet.name} ha sido restaurada y puede volver a aparecer en las búsquedas.`,
        },
        data: {
          type: 'pet_restored',
          petId: pet.id,
          click_action: 'FLUTTER_NOTIFICATION_CLICK',
        },
      });

      logger.info('Restore notification sent via FCM', {
        petId,
        ownerId: owner.id,
        tokensCount: tokens.length,
      });
    }

    // Create in-app notification
    await createNotification({
      recipientId: owner.id,
      type: 'pet_restored',
      message: `${pet.name} ha sido restaurada por un moderador. Tu mascota volverá a aparecer en las búsquedas.`,
      petId: pet.id,
    });

    // Mark notification as sent to prevent spam
    await markRestoredNotificationSent({ petId });

    logger.info('Pet restored and owner notified', { petId });
  } catch (error) {
    logger.error('Error restoring pet', { petId, error });
    throw error;
  }
};
