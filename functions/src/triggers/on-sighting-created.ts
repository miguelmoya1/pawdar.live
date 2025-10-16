import { FieldValue } from 'firebase-admin/firestore';
import { logger } from 'firebase-functions';
import { getPetForBackend, getUserForBackend } from '../data/dataconnect';
import { createNotification } from '../data/notification.repository';
import { sendMulticast } from '../data/push.repository';

export const onSightingCreated = async (
  context:
    | {
        petId?: string;
        reporterId?: string;
        reporterName?: string;
        message?: string;
      }
    | undefined,
) => {
  const petId = context?.petId;
  if (!petId) {
    logger.debug('Sighting created without petId; skipping');
    return;
  }

  try {
    const petResponse = await getPetForBackend({ petId });
    const pet = petResponse.data.pet;

    if (!pet) {
      logger.warn('Sighting for non-existent pet; ignoring', { petId });
      return;
    }

    const ownerId = pet.ownerId;
    const petName = pet.name;

    logger.info('Processing new sighting for pet', { petId, ownerId });

    if (!ownerId) {
      logger.warn('Pet has no ownerId; skipping owner notification', {
        petId,
      });
      return;
    }

    logger.info('Creating notification for sighting', { petId, ownerId });

    const messageText = petName
      ? `New sighting reported for "${petName}".`
      : 'New sighting reported for your pet.';

    const not = await createNotification(ownerId, {
      type: 'sighting_created',
      petId,
      createdAt: FieldValue.serverTimestamp(),
      isRead: false,
      message: messageText,
    });

    logger.info('Notification created successfully', { petId, ownerId });

    if (!not?.data) {
      logger.error('Failed to create notification record for sighting', {
        ownerId,
      });
      return;
    }

    logger.info('Fetching owner user details for push notification', { ownerId });

    const userResponse = await getUserForBackend({ userId: ownerId });
    const user = userResponse.data.user;

    logger.info('Owner user details fetched successfully', { ownerId });

    if (!user) {
      logger.warn('Owner user not found; skipping push', { ownerId });
      return;
    }

    if (!user.fcmTokens || user.fcmTokens.length === 0) {
      logger.info('Owner has no valid FCM tokens; skipping push', {
        ownerId,
      });
      return;
    }

    logger.info('Sending push notification for sighting', { ownerId, petId });

    const dataPayload = {
      id: String(not.id),
      type: String(not.data.type ?? ''),
      message: String(not.data.message ?? ''),
      petId: String(not.data.petId ?? ''),
      createdAt: new Date().toISOString(),
    };

    await sendMulticast({
      tokens: user.fcmTokens,
      notification: {
        title: 'New sighting',
        body: petName
          ? `There is a new sighting for "${petName}".`
          : 'There is a new sighting for your pet.',
      },
      data: dataPayload,
    });

    logger.info('Push notification sent successfully', { ownerId, petId });
  } catch (e) {
    logger.error('Failed to process sighting create', {
      petId,
      error: String(e),
    });
  }
};
