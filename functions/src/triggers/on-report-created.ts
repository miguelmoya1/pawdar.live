import { logger } from 'firebase-functions';
import { getPetForBackend, updatePetReportCount, updatePetReviewStatus } from '../data/dataconnect';

const REPORTS_THRESHOLD = 3; // Number of unique reports to trigger auto-review

export const onReportCreated = async (
  after: { petId?: string; reporterId?: string } | undefined,
) => {
  const petId = after?.petId;
  const reporterId = after?.reporterId;

  if (!petId) {
    logger.debug('Report created without petId; skipping quarantine');
    return;
  }

  if (!reporterId) {
    logger.debug('Report created without reporterId; skipping quarantine');
    return;
  }

  try {
    const petResponse = await getPetForBackend({ petId });
    const pet = petResponse.data.pet;

    if (!pet) {
      logger.warn('Report created for non-existent pet; ignoring', { petId });
      return;
    }

    if (pet.deletedAt) {
      logger.info('Pet already soft-deleted; skipping quarantine update', {
        petId,
      });
      return;
    }

    // Increment report count
    const newReportCount = (pet.reportCount || 0) + 1;
    const shouldQuarantine = newReportCount >= REPORTS_THRESHOLD;

    // Update pet with new report count
    await updatePetReportCount({
      petId,
      reportCount: newReportCount,
    });

    // Update review status if threshold reached
    if (shouldQuarantine && !pet.isUnderReview) {
      await updatePetReviewStatus({
        petId,
        isUnderReview: true,
      });
    }

    logger.info('Pet report count updated', {
      petId,
      reportCount: newReportCount,
      isUnderReview: shouldQuarantine,
    });
  } catch (e) {
    logger.error('Failed to process report create', {
      petId,
      error: String(e),
    });
  }
};
