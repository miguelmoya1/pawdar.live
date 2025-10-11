import { setGlobalOptions } from 'firebase-functions/v2';
import {
  onDocumentCreated,
  onDocumentDeleted,
  onDocumentUpdated,
} from 'firebase-functions/v2/firestore';
import { onSchedule } from 'firebase-functions/v2/scheduler';
import { onDailyOrphanImageCleanup } from './triggers/on-daily-orphan-image-cleanup';
import { onPetImagesUpdated } from './triggers/on-pet-images-updated';
import { onPetLocationUpdated } from './triggers/on-pet-location-updated';
import { onReportCreated } from './triggers/on-report-created';
import { onReportUpdated } from './triggers/on-report-updated';
import { onSightingCreated } from './triggers/on-sighting-created';

setGlobalOptions({ region: 'europe-west1', maxInstances: 10 });

/**
 * TODO: Migrate all Firestore triggers to Data Connect
 * These functions currently listen to Firestore document changes.
 * In the future, they should be migrated to react to Data Connect mutations instead.
 */

export const onPetUpdated = onDocumentUpdated('pets/{petId}', async (event) => {
  const before = event.data?.before.data();
  const after = event.data?.after.data();
  const ref = event.data?.after.ref;

  if (!ref) {
    return;
  }

  await onPetLocationUpdated(ref, before, after);
  await onPetImagesUpdated(before, after);
});

export const onPetDeleted = onDocumentDeleted('pets/{petId}', async (event) => {
  const before = event.data?.data();

  await onPetImagesUpdated(before);
});

export const onReportResolvedGlobal = onDocumentUpdated('reports/{reportId}', async (event) => {
  const after = event.data?.after.data();
  const before = event.data?.before.data();

  await onReportUpdated(before, after);
});

// Quarantine pet automatically when a report is created
export const onReportCreatedGlobal = onDocumentCreated('reports/{reportId}', async (event) => {
  const raw = event.data?.data() as Record<string, unknown> | undefined;
  const petId = typeof raw?.petId === 'string' ? raw.petId : undefined;
  const reporterId = typeof raw?.reporterId === 'string' ? raw.reporterId : undefined;

  await onReportCreated({ petId, reporterId });
});

// Notify pet owner when a sighting is created under a pet
export const onSightingCreatedForPet = onDocumentCreated(
  'pets/{petId}/sightings/{sightingId}',
  async (event) => {
    const raw = event.data?.data() as Record<string, unknown> | undefined;
    const petId = event.params?.petId as string | undefined;
    const reporterId = typeof raw?.reporterId === 'string' ? raw.reporterId : undefined;
    const reporterName = typeof raw?.reporterName === 'string' ? raw.reporterName : undefined;
    const message = typeof raw?.message === 'string' ? raw.message : undefined;
    await onSightingCreated({
      petId,
      reporterId,
      reporterName,
      message,
    });
  },
);

// Daily cleanup at 03:00 UTC to remove orphaned images in Storage under /users/**/pets/**/images
export const dailyOrphanImageCleanup = onSchedule(
  '0 3 * * *',
  async () => await onDailyOrphanImageCleanup(),
);
