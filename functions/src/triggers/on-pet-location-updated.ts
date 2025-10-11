import { Timestamp } from 'firebase-admin/firestore';
import { logger } from 'firebase-functions';

export const onPetLocationUpdated = async (
  ref: FirebaseFirestore.DocumentReference,
  before?: { location?: FirebaseFirestore.GeoPoint },
  after?: { location?: FirebaseFirestore.GeoPoint },
) => {
  if (!after) {
    return;
  }

  const beforeLoc = before?.location;
  const afterLoc = after.location;
  if (!afterLoc) {
    return;
  }

  const locChanged =
    !beforeLoc ||
    beforeLoc.latitude !== afterLoc.latitude ||
    beforeLoc.longitude !== afterLoc.longitude;

  // Only update timestamp when location actually changes
  if (!locChanged) {
    return;
  }

  try {
    await ref.update({
      lastLocationUpdate: Timestamp.now(),
    });
  } catch (error) {
    logger.error('Error updating pet location:', error);
  }
};
