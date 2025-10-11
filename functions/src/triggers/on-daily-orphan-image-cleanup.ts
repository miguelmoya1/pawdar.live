/**
 * Daily cleanup of orphaned images in Cloud Storage.
 *
 * TODO: Update to query Data Connect instead of Firestore
 * Once Data Connect queries are set up, replace the Firestore query
 * with a Data Connect query to get all active pet image URLs.
 *
 * For now, this function is disabled to prevent errors.
 */
const onDailyOrphanImageCleanup = async () => {
  console.warn(
    '[cron] Image cleanup temporarily disabled during Firestore to Data Connect migration',
  );
  console.warn('[cron] TODO: Implement Data Connect query for active pet images');

  // TODO: Uncomment and update after adding Data Connect query
  /*
  const bucket = getStorage().bucket();

  // Build referenced storage paths from Data Connect
  // Query all active pets and their image URLs
  const { data } = await executeQuery(getAllActivePetsRef());
  const referenced = new Set<string>();
  
  for (const pet of data.pets) {
    const list = pet.imagesUrl ?? [];
    for (const url of list) {
      const idx = url.indexOf("/o/");
      if (idx === -1) continue;
      const start = idx + 3;
      const end = url.indexOf("?", start);
      const encodedPath =
        end === -1 ? url.substring(start) : url.substring(start, end);
      try {
        const p = decodeURIComponent(encodedPath);
        referenced.add(p);
      } catch (e) {
        console.warn("[cron] decode path failed", e);
      }
    }
  }

  // Delete files not referenced
  const [files] = await bucket.getFiles({ prefix: "users/" });
  await Promise.allSettled(
    files.map(async (file) => {
      const path = file.name;
      if (!referenced.has(path)) {
        try {
          await file.delete();
          console.log("[cron] Deleted orphan image:", path);
        } catch (e) {
          console.warn("[cron] delete orphan failed", path, e);
        }
      }
    }),
  );
  */
};

export { onDailyOrphanImageCleanup };
