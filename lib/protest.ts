import fs from "node:fs/promises";
import path from "node:path";

// Фотографии показа лежат в public/collections/protest.
// Файл cover.* используется как обложка и в галерею не попадает.
const PHOTO_DIR = path.join(process.cwd(), "public", "collections", "protest");
const IMAGE_EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif"]);

export async function getProtestPhotos(): Promise<string[]> {
  try {
    const files = await fs.readdir(PHOTO_DIR);

    return files
      .filter((file) => IMAGE_EXTENSIONS.has(path.extname(file).toLowerCase()))
      .filter((file) => !/^cover\./i.test(file))
      .sort((a, b) => a.localeCompare(b, "ru", { numeric: true }))
      .map((file) => `/collections/protest/${encodeURIComponent(file)}`);
  } catch {
    return [];
  }
}

export async function getProtestPhotoCount(): Promise<number> {
  return (await getProtestPhotos()).length;
}
