/** The hero photo a landing preloads must be the one its page paints, or the phone downloads two. */
import { describe, it, expect, vi, afterAll } from "vitest";
import fs from "fs";
import os from "os";
import path from "path";
import express from "express";
import request from "supertest";

vi.mock("./storage", () => ({
  storage: new Proxy({}, { get: () => async () => [] }),
}));

import { serveWithSEO } from "./seoInjector";

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "heropreload-"));
fs.writeFileSync(path.join(tmp, "index.html"), '<!doctype html><html><head><title>x</title></head><body><div id="root"></div></body></html>');
afterAll(() => fs.rmSync(tmp, { recursive: true, force: true }));

const PAGES: Array<[string, string]> = [
  ["/es/alquiler-barcos-blanes", "location-blanes"],
  ["/es/alquiler-barcos-lloret-de-mar", "location-lloret-de-mar"],
  ["/es/alquiler-barcos-tossa-de-mar", "location-tossa-de-mar"],
  ["/es/alquiler-barcos-malgrat-de-mar", "location-malgrat-de-mar"],
  ["/es/alquiler-barcos-santa-susanna", "location-santa-susanna"],
  ["/es/alquiler-barcos-calella", "location-calella"],
  ["/es/alquiler-barcos-pineda-de-mar", "location-pineda-de-mar"],
  ["/es/alquiler-barcos-cerca-barcelona", "location-barcelona"],
  ["/es/barcos-con-licencia", "category-licensed"],
  ["/es/alquiler-barco-con-patron", "category-captained"],
];

describe("landing hero preload", () => {
  const app = express();
  app.get("*", (req, res) => serveWithSEO(req, res, tmp));

  it.each(PAGES)("%s preloads the photo of %s.tsx", async (url, page) => {
    const source = fs.readFileSync(path.resolve(`client/src/pages/${page}.tsx`), "utf8");
    const base = source.match(/[bB]asePath(?:=|: )"(\/images\/locations\/hero-[^"]+)"/)![1];
    const html = (await request(app).get(url)).text;
    const preloads = [...html.matchAll(/<link rel="preload" as="image"[^>]*>/g)].map((m) => m[0]);
    expect(preloads).toHaveLength(2);
    expect(preloads[0]).toContain(`href="${base}-mobile.avif"`);
    expect(preloads[0]).toContain('media="(max-width: 767px)"');
    expect(preloads[1]).toContain(`href="${base}.avif"`);
    expect(preloads[1]).toContain('media="(min-width: 768px)"');
    for (const suffix of ["-mobile.avif", ".avif"]) expect(fs.existsSync(`client/public${base}${suffix}`)).toBe(true);
  });
});
