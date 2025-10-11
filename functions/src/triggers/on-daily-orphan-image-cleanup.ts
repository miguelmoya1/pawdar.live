import { getStorage } from "firebase-admin/storage";
import { db } from "../data/db";

const onDailyOrphanImageCleanup = async () => {
  const bucket = getStorage().bucket();

  // Build referenced storage paths from all pet docs
  const petSnap = await db.collection("pets").get();
  const referenced = new Set<string>();
  for (const doc of petSnap.docs) {
    const data = doc.data() as { imagesUrl?: string[] };
    const list = data.imagesUrl ?? [];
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
        } catch (e) {
          console.warn("[cron] delete orphan failed", path, e);
        }
      }
    }),
  );
};

export { onDailyOrphanImageCleanup };
