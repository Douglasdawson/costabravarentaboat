import { describe, it, expect, vi, afterAll } from "vitest";
import fs from "fs";
import os from "os";
import path from "path";

vi.hoisted(() => {
  process.env.BASE_URL = "https://www.costabravarentaboat.com";
});

// Production semantics: the captained excursion row has requiresLicense=false (CLAUDE.md).
vi.mock("./storage", async () => {
  const bd = await import("../shared/boatData");
  const rows = Object.values(bd.BOAT_DATA).map(b => ({
    ...b,
    isActive: !bd.BASELINE_INACTIVE_BOAT_IDS.includes(b.id),
    requiresLicense: bd.boatDataRequiresLicense(b),
    capacity: parseInt(b.specifications.capacity, 10) || 5,
    imageUrl: null,
  }));
  const handler = (k: string | symbol) => (k === "getAllBoats" ? async () => rows : async () => []);
  return {
    storage: new Proxy({}, { get: (_t, k) => handler(k) }),
    shopRepo: new Proxy({}, { get: () => async () => [] }),
  };
});
vi.mock("./db", () => ({
  db: {
    select: () => {
      throw new Error("no db in tests");
    },
  },
  pool: {},
}));
vi.mock("./lib/businessStatsCache", () => ({
  getCurrentStats: () => ({ rating: 4.8, userRatingCount: 300, reviews: [] }),
  getCurrentRating: () => 4.8,
  getCurrentReviewCount: () => 300,
}));
vi.mock("./seo/thinContentGuard", () => ({ shouldNoindexThinContent: async () => false }));
import express from "express";
import request from "supertest";
import { serveWithSEO, CAPTAINED_BOAT_ID } from "./seoInjector";
import { getLocalizedPath } from "../shared/i18n-routes";
import { BOAT_DATA } from "../shared/boatData";
import { es } from "../client/src/i18n/es";
import { en } from "../client/src/i18n/en";
import { ca } from "../client/src/i18n/ca";
import { fr } from "../client/src/i18n/fr";
import { de } from "../client/src/i18n/de";
import { nl } from "../client/src/i18n/nl";
import { it as itLocale } from "../client/src/i18n/it";
import { ru } from "../client/src/i18n/ru";
import type { LangCode } from "../shared/seoConstants";

/**
 * Issue #31 (GSC: "alquiler barco para fiesta costa brava", pos 9.8, 0 clicks): the captained
 * landing answers the party / hen-stag intent in the JS-less SSR body and in its FAQPage, in the
 * 8 locales, with the facts of the page (6 pax, per-boat price from boatData), and the Costa
 * Brava landing links to that section.
 */
const LANGS: LangCode[] = ["es", "en", "ca", "fr", "de", "nl", "it", "ru"];
const BUNDLES = { es, en, ca, fr, de, nl, it: itLocale, ru } as Record<LangCode, typeof es>;

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "captparty-"));
fs.writeFileSync(
  path.join(tmp, "index.html"),
  '<!doctype html><html><head><title>x</title><meta name="description" content="x"></head><body><div id="root"></div></body></html>'
);
afterAll(() => fs.rmSync(tmp, { recursive: true, force: true }));

async function get(url: string): Promise<string> {
  const a = express();
  a.get("*", (req, res) => serveWithSEO(req, res, tmp));
  const r = await request(a).get(url).set("User-Agent", "GPTBot").redirects(0);
  expect(r.status).toBe(200);
  return r.text ?? "";
}

const decode = (s: string) =>
  s
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");

describe("captained landing: party section (issue #31)", () => {
  const price = String(BOAT_DATA[CAPTAINED_BOAT_ID].pricing.BAJA.prices["2h"]);

  it("Spanish SSR body mentions despedida and the per-boat price", async () => {
    const html = decode(await get(getLocalizedPath("categoryCaptained", "es")));
    expect(html).toMatch(/despedida/i);
    expect(html).toContain(`desde ${price}€ las 2 horas`);
  });

  for (const lang of LANGS) {
    const cp = BUNDLES[lang].captainedPage!;
    it(`${lang}: H2, groups note, shared-trips link and FAQPage question in the SSR shell`, async () => {
      const html = decode(await get(getLocalizedPath("categoryCaptained", lang)));
      expect(html).toContain(`<h2 id="fiestas">${cp.partyTitle}</h2>`);
      expect(html).toContain(cp.partyGroups);
      expect(html).not.toContain("{price}");
      expect(html).toContain(
        `href="https://www.costabravarentaboat.com${getLocalizedPath("sharedSailing", lang)}"`
      );
      const partyFaq = cp.faq.find(f => f.q === cp.faq[2].q)!;
      expect(partyFaq.a).toMatch(/6/);
      const ld = [
        ...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g),
      ]
        .map(m => m[1])
        .join("\n");
      expect(ld).toContain(JSON.stringify(partyFaq.q).slice(1, -1));
    });

    it(`${lang}: same FAQ length as Spanish and a Costa Brava anchor label`, () => {
      expect(cp.faq.length).toBe(es.captainedPage!.faq.length);
      expect(BUNDLES[lang].locationPages.costaBrava?.sections?.partyLinkLabel).toBeTruthy();
      for (const s of [cp.partyTitle, cp.partyIntro, cp.partyGroups, cp.faq[2].q, cp.faq[2].a])
        expect(s).not.toMatch(/—/);
    });
  }
});
