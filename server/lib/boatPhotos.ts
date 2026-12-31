import { randomUUID } from "crypto";
import { mkdir, rename, writeFile } from "fs/promises";
import path from "path";
import sharp from "sharp";

const NAME = /^[0-9a-f-]{36}\.webp$/;

/** Root of the persistent disk (Coolify volume). Anything written outside it is lost on the next deploy. */
const root = () => process.env.UPLOADS_DIR || "/data/uploads";

/** Turns an uploaded photo into a WebP the site can serve, stores it and returns its public path. Throws if it is not an image. */
export async function saveBoatPhoto(input: Buffer): Promise<string> {
  // rotate(): phones store the turn in the metadata, which the WebP drops (with the GPS position).
  const photo = await sharp(input)
    .rotate()
    .resize(2000, 2000, { fit: "inside", withoutEnlargement: true })
    .webp({ quality: 82 })
    .toBuffer()
    .catch(() => {
      throw new NotAPhotoError();
    });
  const dir = path.join(root(), "boat-images");
  // Not recursive on purpose: without the disk mounted this fails instead of saving to a folder that will vanish.
  await mkdir(dir).catch((e: NodeJS.ErrnoException) => {
    if (e.code !== "EEXIST") throw e;
  });
  const name = `${randomUUID()}.webp`;
  await writeFile(path.join(dir, `${name}.tmp`), photo);
  await rename(path.join(dir, `${name}.tmp`), path.join(dir, name));
  return `/objects/boat-images/${name}`;
}

export class NotAPhotoError extends Error {}

/** File on disk of a public name, or null if we never gave out a name like that. */
export function boatPhotoFile(name: string): string | null {
  return NAME.test(name) ? path.join(root(), "boat-images", name) : null;
}
