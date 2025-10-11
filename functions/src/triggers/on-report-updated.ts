import { FieldValue } from "firebase-admin/firestore";
import { logger } from "firebase-functions";
import { mapDataToPet } from "../core/mappers/pet.mapper";
import { mapDataToReport } from "../core/mappers/report.mapper";
import { db } from "../data/db";
import { createNotification } from "../data/notification.repository";

export const onReportUpdated = async (before: unknown, after: unknown) => {
  const reportBefore = mapDataToReport(before);
  const reportAfter = mapDataToReport(after);

  const petId = reportAfter?.petId ?? reportBefore?.petId;

  if (!reportAfter || !reportBefore || !petId) {
    logger.debug("Report resolution change skipped", {
      hasBefore: !!reportBefore,
      hasAfter: !!reportAfter,
      hasPetId: !!petId,
    });
    return;
  }

  const wasRemoved = reportBefore.resolution?.status === "removed";
  const isRemoved = reportAfter.resolution?.status === "removed";

  if (isRemoved && !wasRemoved) {
    logger.info(
      "Report resolved as removed. Proceeding to archive pet and notify owner",
      {
        petId,
        beforeStatus: reportBefore.resolution?.status ?? "none",
        afterStatus: reportAfter.resolution?.status ?? "none",
      },
    );

    const petDoc = db.collection("pets").doc(petId);

    const petDocument = await petDoc.get();
    const pet = mapDataToPet(petDocument.data());

    if (!pet) {
      logger.warn("Pet not found while resolving report removal; skipping", {
        petId,
      });
      return;
    }

    const ownerId = pet.ownerId;

    if (!ownerId) {
      logger.warn(
        "Pet owner ID not found while resolving report removal; skipping",
        {
          petId,
        },
      );
      return;
    }

    try {
      await petDoc.update({
        isUnderReview: false,
        deletedAt: FieldValue.serverTimestamp(),
      });

      logger.info("Pet document soft-deleted due to moderation", { petId });
    } catch (e) {
      logger.error("Failed to soft-delete pet document", {
        petId,
        error: String(e),
      });
    }

    try {
      const reason = reportAfter.resolution?.note || "";
      const reasonSuffix = reason ? ` Reason: ${reason}` : "";
      await createNotification(ownerId, {
        type: "pet_removed",
        petId,
        createdAt: FieldValue.serverTimestamp(),
        isRead: false,
        message:
          // TODO: Maybe change to REPORTS.PET_REMOVED_BY_MODERATION in the future
          "Your pet listing was removed by moderation due to reports. Please review our guidelines." +
          reasonSuffix,
      });

      logger.info("Owner notified of pet removal", { ownerId, petId });
    } catch (e) {
      logger.error("Failed to create owner notification", {
        ownerId,
        petId,
        error: String(e),
      });
    }
  }
};
