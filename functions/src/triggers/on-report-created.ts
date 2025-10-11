import { FieldValue } from "firebase-admin/firestore";
import { logger } from "firebase-functions";
import { mapDataToPet } from "../core/mappers/pet.mapper";
import { db } from "../data/db";

const REPORTS_THRESHOLD = 3; // Number of unique reports to trigger auto-review

export const onReportCreated = async (
  after: { petId?: string; reporterId?: string } | undefined,
) => {
  const petId = after?.petId;
  const reporterId = after?.reporterId;

  if (!petId) {
    logger.debug("Report created without petId; skipping quarantine");
    return;
  }

  if (!reporterId) {
    logger.debug("Report created without reporterId; skipping quarantine");
    return;
  }

  try {
    const petDoc = db.collection("pets").doc(petId);

    const petRaw = await petDoc.get();
    const pet = mapDataToPet(petRaw.data());

    if (!pet) {
      logger.warn("Report created for non-existent pet; ignoring", { petId });
      return;
    }

    if (pet?.deletedAt) {
      logger.info("Pet already soft-deleted; skipping quarantine update", {
        petId,
      });
      return;
    }

    const reportCollection = petDoc.collection("reporters");
    // TODO: Check this when firestore.rules check if the createdAt is serverTimestamp (do not need this line)
    await reportCollection
      .doc(reporterId)
      .set({ createdAt: FieldValue.serverTimestamp() }, { merge: true });

    const snap = await reportCollection.count().get();

    const shouldQuarantine = snap.data().count >= REPORTS_THRESHOLD;

    await petDoc.set(
      {
        reportCount: snap.data().count,
        isUnderReview: shouldQuarantine,
      },
      { merge: true },
    );
  } catch (e) {
    logger.error("Failed to process report create", {
      petId,
      error: String(e),
    });
  }
};
