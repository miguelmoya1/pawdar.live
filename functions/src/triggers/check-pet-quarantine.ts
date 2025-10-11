import { logger } from 'firebase-functions';
import { sendMulticast } from '../data/push.repository';
import {
  createNotification,
  getPetReportCount,
  updatePetReviewStatus,
} from '../dataconnect-generated';

const REPORT_THRESHOLD = 3;

/**
 * Checks if a pet should be quarantined based on report count
 * Called from frontend after creating a report
 */
export const checkPetQuarantine = async (petId: string, reportId: string) => {
  try {
    const { data } = await getPetReportCount({ petId });
    const pet = data.pet;

    if (!pet) {
      logger.warn('Pet not found for quarantine check', { petId });
      return;
    }

    // Check if pet should be quarantined
    if (pet.reportCount >= REPORT_THRESHOLD && !pet.isUnderReview) {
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

      logger.info('Pet marked for review and owner notified', { petId, reportId });
    }
  } catch (error) {
    logger.error('Error checking pet quarantine', { petId, reportId, error });
    throw error;
  }
};
