import fs from "fs";
import path from "path";
import { describe, expect, it } from "vitest";
import { BOAT_IMAGES, getBoatGalleryPaths, getBoatPhotos } from "./boatImages";

describe("boat photos", () => {
  it("every bundled photo exists on disk", () => {
    for (const id of Object.keys(BOAT_IMAGES))
      for (const p of getBoatGalleryPaths(id))
        expect(fs.existsSync(path.resolve("client/public", p.slice(1))), p).toBe(true);
  });

  it("keeps the stored cover first and does not repeat it", () => {
    const photos = getBoatPhotos("trimarchi-57s", ["Trimarchi_57S_luxury_boat_0ef0159a.png"]);
    expect(photos[0]).toBe(BOAT_IMAGES["trimarchi-57s"]);
    expect(photos).toEqual(getBoatGalleryPaths("trimarchi-57s"));
  });

  it("keeps photos uploaded from the CRM", () => {
    const own = "/objects/boat-images/x";
    const photos = getBoatPhotos("pacific-craft-625", [BOAT_IMAGES["pacific-craft-625"], own]);
    expect(photos[photos.length - 1]).toBe(own);
    expect(new Set(photos).size).toBe(photos.length);
    expect(getBoatPhotos("unknown", [own])).toEqual([own]);
  });
});
