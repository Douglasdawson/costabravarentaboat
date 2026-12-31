import { mkdtemp, readFile, rm } from "fs/promises";
import { tmpdir } from "os";
import path from "path";
import sharp from "sharp";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { boatPhotoFile, NotAPhotoError, saveBoatPhoto } from "./boatPhotos";

let dir: string;
const before = process.env.UPLOADS_DIR;
beforeEach(async () => {
  dir = await mkdtemp(path.join(tmpdir(), "boat-photos-"));
  process.env.UPLOADS_DIR = dir;
});
afterEach(async () => {
  if (before === undefined) delete process.env.UPLOADS_DIR;
  else process.env.UPLOADS_DIR = before;
  await rm(dir, { recursive: true, force: true });
});

const jpeg = (width: number, height: number, orientation?: number) =>
  sharp({ create: { width, height, channels: 3, background: "navy" } })
    .withMetadata({ orientation })
    .jpeg()
    .toBuffer();

describe("boat photos", () => {
  it("stores a phone photo as an upright WebP of at most 2000 px, without its metadata", async () => {
    const url = await saveBoatPhoto(await jpeg(3000, 1500, 6));
    const file = boatPhotoFile(url.split("/").pop() as string) as string;
    const meta = await sharp(await readFile(file)).metadata();
    expect(meta).toMatchObject({ format: "webp", width: 1000, height: 2000 });
    expect(meta.exif).toBeUndefined();
  });

  it("rejects what is not an image", async () => {
    await expect(saveBoatPhoto(Buffer.from("<svg onload=alert(1)"))).rejects.toThrow(NotAPhotoError);
  });

  it("fails when the disk is not mounted instead of saving to a folder that will vanish", async () => {
    process.env.UPLOADS_DIR = path.join(dir, "missing");
    await expect(saveBoatPhoto(await jpeg(10, 10))).rejects.toThrow(/ENOENT/);
  });

  it("only answers to names it gave out", () => {
    for (const name of ["../../etc/passwd", "x.webp", "6ea762c8-3b4e-4d92-813d-5c44238723e0"])
      expect(boatPhotoFile(name)).toBeNull();
  });
});
