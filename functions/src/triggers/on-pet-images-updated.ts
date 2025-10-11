import { getStorage } from "firebase-admin/storage";

const storagePathFromUrl = (url?: string | null): string | null => {
  if (!url) return null;
  try {
    const idx = url.indexOf("/o/");
    if (idx === -1) {
      return null;
    }

    const start = idx + 3; // after '/o/'
    const end = url.indexOf("?", start);
    const encodedPath =
      end === -1 ? url.substring(start) : url.substring(start, end);
    return decodeURIComponent(encodedPath);
  } catch {
    return null;
  }
};

const deleteFilesByUrls = async (urls: Array<string>) => {
  const paths = urls
    .map((u) => storagePathFromUrl(u))
    .filter((p): p is string => !!p);
  if (paths.length === 0) return;

  const bucket = getStorage().bucket();
  await Promise.allSettled(
    paths.map((p) =>
      bucket
        .file(p)
        .delete()
        .catch(() => undefined),
    ),
  );
};

export const onPetImagesUpdated = async (
  before?: { imagesUrl?: string[] },
  after?: { imagesUrl?: string[] },
) => {
  const beforeList = new Set(before?.imagesUrl ?? []);
  const afterList = new Set(after?.imagesUrl ?? []);
  const removed: string[] = [];
  for (const u of beforeList) {
    if (!afterList.has(u)) {
      removed.push(u);
    }
  }
  if (removed.length === 0) {
    return;
  }

  await deleteFilesByUrls(removed);
};
