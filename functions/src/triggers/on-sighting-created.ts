import { FieldValue } from "firebase-admin/firestore";
import { logger } from "firebase-functions";
import { mapDataToPet } from "../core/mappers/pet.mapper";
import { mapDataToUser } from "../core/mappers/user.mapper";
import { db } from "../data/db";
import { createNotification } from "../data/notification.repository";
import { sendMulticast } from "../data/push.repository";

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
    logger.debug("Sighting created without petId; skipping");
    return;
  }

  try {
    const petDoc = db.collection("pets").doc(petId);
    const petRaw = await petDoc.get();
    const pet = mapDataToPet(petRaw.data());

    if (!pet) {
      logger.warn("Sighting for non-existent pet; ignoring", { petId });
      return;
    }

    const ownerId = pet.ownerId;
    const petName = pet.name;

    if (!ownerId) {
      logger.warn("Pet has no ownerId; skipping owner notification", {
        petId,
      });
      return;
    }

    const messageText = petName
      ? `New sighting reported for "${petName}".`
      : "New sighting reported for your pet.";

    const not = await createNotification(ownerId, {
      type: "sighting_created",
      petId,
      createdAt: FieldValue.serverTimestamp(),
      isRead: false,
      message: messageText,
    });

    if (!not?.data) {
      logger.error("Failed to create notification record for sighting", {
        ownerId,
      });
      return;
    }

    const userDoc = db.collection("users").doc(ownerId);
    const userRaw = await userDoc.get();
    const user = mapDataToUser(userRaw.data());

    if (!user) {
      logger.warn("Owner user not found; skipping push", { ownerId });
      return;
    }
    if (!user.hasValidFcmTokens()) {
      logger.info("Owner has no valid FCM tokens; skipping push", {
        ownerId,
      });
      return;
    }

    const dataPayload = {
      id: String(not.id),
      type: String(not.data.type ?? ""),
      message: String(not.data.message ?? ""),
      petId: String(not.data.petId ?? ""),
      createdAt: new Date().toISOString(),
    };

    await sendMulticast({
      tokens: user.fcmTokens,
      notification: {
        title: "New sighting",
        body: petName
          ? `There is a new sighting for "${petName}".`
          : "There is a new sighting for your pet.",
      },
      data: dataPayload,
    });
  } catch (e) {
    logger.error("Failed to process sighting create", {
      petId,
      error: String(e),
    });
  }
};
