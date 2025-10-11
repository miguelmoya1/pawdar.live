import { logger } from 'firebase-functions';
import { sendMulticast } from '../data/push.repository';
import {
  createNotification,
  getPetReportCount,
  markUnderReviewNotificationSent,
  updatePetReportCount,
  updatePetReviewStatus,
} from '../dataconnect-generated';

const REPORT_THRESHOLD = 3;
const NOTIFICATION_COOLDOWN_MS = 60 * 60 * 1000; // 1 hour cooldown

/**
 * Checks if a pet should be quarantined based on report count
 * Called from frontend after creating a report
 */
export const checkPetQuarantine = async (petId: string, reportId: string) => {
  try {
    // First, get the current pet info
    const { data: currentData } = await getPetReportCount({ petId });
    const currentPet = currentData.pet;

    if (!currentPet) {
      logger.warn('Pet not found for quarantine check', { petId });
      return;
    }

    // Increment the report count
    const newReportCount = currentPet.reportCount + 1;
    await updatePetReportCount({ petId, reportCount: newReportCount });

    logger.info('Incremented report count for pet', {
      petId,
      reportId,
      oldCount: currentPet.reportCount,
      newCount: newReportCount,
    });

    // Check if pet should be quarantined
    if (newReportCount >= REPORT_THRESHOLD && !currentPet.isUnderReview) {
      const pet = currentPet;

      // Check if we already sent a notification recently (deduplication)
      const lastNotificationTime = pet.lastUnderReviewNotificationAt
        ? new Date(pet.lastUnderReviewNotificationAt).getTime()
        : 0;
      const timeSinceLastNotification = Date.now() - lastNotificationTime;

      if (timeSinceLastNotification < NOTIFICATION_COOLDOWN_MS) {
        logger.info('Skipping notification due to cooldown', {
          petId,
          timeSinceLastNotification,
          cooldownMs: NOTIFICATION_COOLDOWN_MS,
        });
        return;
      }

      logger.info('Pet exceeded report threshold, marking for review', {
        petId,
        reportCount: pet.reportCount,
        threshold: REPORT_THRESHOLD,
      });

      // Mark pet for review
      await updatePetReviewStatus({
        petId,
        isUnderReview: true,
      });

      // Send notification to pet owner
      const owner = pet.owner;
      const tokens = (owner.fcmTokens || []).filter((t) => t && t.length > 0);

      if (tokens.length > 0) {
        await sendMulticast({
          tokens,
          notification: {
            title: 'Mascota en revisión',
            body: `${pet.name} ha sido marcada para revisión debido a múltiples reportes.`,
          },
          data: {
            type: 'pet_under_review',
            petId: pet.id,
            click_action: 'FLUTTER_NOTIFICATION_CLICK',
          },
        });

        logger.info('Quarantine notification sent via FCM', {
          petId,
          ownerId: owner.id,
          tokensCount: tokens.length,
        });
      }

      // Create in-app notification
      await createNotification({
        recipientId: owner.id,
        type: 'pet_under_review',
        message: `${pet.name} ha sido marcada para revisión debido a múltiples reportes. Un moderador revisará el caso pronto.`,
        petId: pet.id,
      });

      // Mark notification as sent to prevent spam
      await markUnderReviewNotificationSent({ petId });

      logger.info('Pet marked for review and owner notified', { petId, reportId });
    }
  } catch (error) {
    logger.error('Error checking pet quarantine', { petId, reportId, error });
    throw error;
  }
};
