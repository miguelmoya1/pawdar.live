import { logger } from 'firebase-functions';
import {
  getSightingForNotification,
  createNotification,
} from '../dataconnect-generated';
import { sendMulticast } from '../data/push.repository';

/**
 * Sends push notification when a new sighting is created
 * Called from frontend after Data Connect mutation
 */
export const notifySightingCreated = async (sightingId: string) => {
  try {
    // Query Data Connect for the sighting details
    const { data } = await getSightingForNotification({ sightingId });

    const sighting = data.sighting;
    if (!sighting) {
      logger.warn('Sighting not found', { sightingId });
      return;
    }

    const pet = sighting.pet;
    const owner = pet.owner;
    const reporter = sighting.reporter;

    // Get FCM tokens
    const tokens = (owner.fcmTokens || []).filter((t) => t && t.length > 0);
    if (tokens.length === 0) {
      logger.info('Owner has no FCM tokens', { ownerId: owner.id });
      // Still create in-app notification even if no FCM tokens
    } else {
      // Send push notification
      await sendMulticast({
        tokens,
        notification: {
          title: `Nueva observación de ${pet.name}`,
          body: `${reporter.username}: ${sighting.message}`,
        },
        data: {
          type: 'sighting_created',
          petId: pet.id,
          sightingId: sighting.id,
          click_action: 'FLUTTER_NOTIFICATION_CLICK',
        },
      });

      logger.info('Sighting notification sent via FCM', {
        sightingId,
        ownerId: owner.id,
        tokensCount: tokens.length,
      });
    }

    // Create in-app notification in Data Connect
    await createNotification({
      recipientId: owner.id,
      type: 'sighting_created',
      message: `${reporter.username} ha reportado un avistamiento de ${pet.name}`,
      petId: pet.id,
    });

    logger.info('In-app notification created', { sightingId, ownerId: owner.id });
  } catch (error) {
    logger.error('Error sending sighting notification', { sightingId, error });
    throw error;
  }
};
