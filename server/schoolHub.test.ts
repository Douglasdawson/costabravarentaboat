/**
 * Escola Nàutica Blanes hub (/es/escuela-nautica-blanes, /ca/escola-nautica-blanes, /en/nautical-school-blanes).
 * What a crawler without JS gets (no prerender in prod) and the real 404 in the five languages the school
 * does not speak. Copy and routes: shared/escolaNauticaHub.ts, shared/i18n-routes.ts.
 */
import { describe, it, expect, vi, afterAll } from "vitest";
import fs from "fs";
import os from "os";
import path from "path";

vi.hoisted(() => {
  process.env.JWT_SECRET = "t".repeat(40);
  process.env.ADMIN_PIN = "123456";
  process.env.BASE_URL = "https://www.costabravarentaboat.com";
  process.env.DATABASE_URL = "postgres://u:p@127.0.0.1:1/x";
});

vi.mock("./storage", async () => ({
  storage: new Proxy({}, { get: () => async () => [] }),
  shopRepo: new Proxy({}, { get: () => async () => [] }),
}));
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
import { serveWithSEO, isValidSPARoute } from "./seoInjector";
import { registerSitemapRoutes } from "./routes/sitemaps";
import {
  SCHOOL_MAILBOX,
  SCHOOL_PRICES,
  escolaNauticaHubCopy,
  schoolPrice,
} from "../shared/escolaNauticaHub";
import { HREFLANG_CODES } from "../shared/seoConstants";
import { ESCOLA_NAUTICA_DOMAIN, escolaNauticaUrl } from "../shared/escolaNauticaLinks";

const BASE = "https://www.costabravarentaboat.com";
const SCHOOL_HOST = new URL(ESCOLA_NAUTICA_DOMAIN).hostname;
const HOME_TITLE = "HOME-TITLE-DO-NOT-LEAK";
const HUB = {
  es: "/es/escuela-nautica-blanes",
  ca: "/ca/escola-nautica-blanes",
  en: "/en/nautical-school-blanes",
} as const;
const NO_HUB = ["de", "fr", "it", "nl", "ru"] as const;

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "school-hub-"));
fs.writeFileSync(
  path.join(tmp, "index.html"),
  `<!doctype html><html><head><title>${HOME_TITLE}</title><meta name="description" content="home description"><link rel="canonical" href="${BASE}"><meta property="og:description" content="home og"></head><body><div id="root"></div></body></html>`
);
afterAll(() => fs.rmSync(tmp, { recursive: true, force: true }));

const app = express();
registerSitemapRoutes(app);
app.get("*", (req, res) => serveWithSEO(req, res, tmp));

const tag = (html: string, re: RegExp) => html.match(re)?.[1] ?? "";
const unescape = (v: string) =>
  v
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
const jsonLd = (html: string) =>
  [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].flatMap(
    m => {
      const j = JSON.parse(m[1]);
      return j["@graph"] ?? [j];
    }
  );
const crawler = (url: string) => request(app).get(url).set("User-Agent", "Googlebot");

describe("hub in es/ca/en: SSR for crawlers", () => {
  for (const lang of ["es", "ca", "en"] as const) {
    describe(lang, () => {
      const url = HUB[lang];
      const copy = escolaNauticaHubCopy(lang)!;

      it("200 with its own title, description and canonical, indexable", async () => {
        const r = await crawler(url);
        expect(r.status).toBe(200);
        expect(unescape(tag(r.text, /<title>([^<]*)<\/title>/))).toBe(copy.seoTitle);
        expect(r.text).not.toContain(HOME_TITLE);
        expect(unescape(tag(r.text, /<meta name="description" content="([^"]*)"/))).toBe(
          copy.seoDescription
        );
        expect(tag(r.text, /<link rel="canonical" href="([^"]*)"/)).toBe(`${BASE}${url}`);
        expect(r.text).not.toMatch(/noindex/i);
      });

      it("hreflang only for es/ca/en (+ x-default to ES), never for the other five", async () => {
        const r = await crawler(url);
        const hrefs = [
          ...r.text.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g),
        ].map(m => [m[1], m[2]]);
        const byLang = Object.fromEntries(hrefs);
        expect(byLang[HREFLANG_CODES.es]).toBe(`${BASE}${HUB.es}`);
        expect(byLang[HREFLANG_CODES.ca]).toBe(`${BASE}${HUB.ca}`);
        expect(byLang[HREFLANG_CODES.en]).toBe(`${BASE}${HUB.en}`);
        expect(byLang["x-default"]).toBe(`${BASE}${HUB.es}`);
        for (const other of NO_HUB)
          expect(Object.keys(byLang), other).not.toContain(HREFLANG_CODES[other]);
        expect(Object.keys(byLang).sort()).toEqual(
          [HREFLANG_CODES.es, HREFLANG_CODES.ca, HREFLANG_CODES.en, "x-default"].sort()
        );
      });

      it("body without JS: h1, status, FAQ answers and internal links to the pillar and the home", async () => {
        const r = await crawler(url);
        expect(r.text).toContain(`<h1>`);
        expect(unescape(r.text)).toContain(copy.hero.title);
        expect(unescape(r.text)).toContain(copy.status.callout);
        for (const f of copy.faq) expect(unescape(r.text), f.q).toContain(f.a);
        // Crawlers without JS must see every section of the page: the expected prices with their caveat,
        // the towns, the visitor's version, the programme with its conditions and its FAQ, the data notice.
        const body = unescape(r.text);
        expect(body).toContain(copy.prices.note);
        for (const p of SCHOOL_PRICES)
          expect(body).toContain(
            `<td>${schoolPrice(lang, p.weekday)}</td><td>${schoolPrice(lang, p.weekend)}</td>`
          );
        expect(body).toContain(copy.towns.title);
        for (const t of copy.towns.items) expect(body, t.title).toContain(t.desc);
        expect(body).toContain(copy.tourists.title);
        for (const b of copy.tourists.blocks) for (const i of b.items) expect(body, i).toContain(i);
        expect(body).toContain(copy.program.lead);
        expect(body).toContain(copy.program.earlyBird);
        for (const c of copy.program.conditions) expect(body, c).toContain(c);
        for (const f of copy.program.faq) expect(body, f.q).toContain(f.a);
        for (const d of copy.dataInfo.items) expect(body, d.title).toContain(d.desc);
        // The anchors the school's emails and invite links point at.
        expect(r.text).toContain('id="lista-de-espera"');
        expect(r.text).toContain('id="trae-a-un-amigo"');
        expect(r.text).toContain('id="condiciones"');
        // The promise sits next to the form and the conditions are one click away from it.
        expect(r.text).toContain('<a href="#condiciones">');
        // Internal links, always with the language prefix (never the bare /barcos style).
        expect(r.text).toContain(`href="/${lang}/"`);
        expect(r.text).toMatch(
          new RegExp(
            `href="/${lang}/(licencia-navegacion-titulin|boat-license-course|llicencia-navegacio-titulin)"`
          )
        );
        // The school's site is the main one: the hub links to it exactly once, in its own language, and its
        // domain appears nowhere else except inside the mailbox (SCHOOL_MAILBOX).
        const link = `href="${escolaNauticaUrl(lang, "hub")}"`;
        expect(body.split(link)).toHaveLength(2);
        expect(body.replaceAll(SCHOOL_MAILBOX, "").replace(link, "")).not.toContain(SCHOOL_HOST);
      });

      it("JSON-LD is only WebPage + FAQPage + BreadcrumbList", async () => {
        const r = await crawler(url);
        const types = jsonLd(r.text).map(n => n["@type"]);
        for (const banned of ["Service", "Product", "Course", "EducationalOrganization", "Offer"]) {
          expect(types, banned).not.toContain(banned);
        }
        expect(types).toEqual(expect.arrayContaining(["WebPage", "FAQPage", "BreadcrumbList"]));
        expect(JSON.stringify(jsonLd(r.text))).not.toMatch(/aggregateRating|"price"|"offers"/);
      });
    });
  }
});

describe("hub in de/fr/it/nl/ru: real 404", () => {
  const slugs = ["escuela-nautica-blanes", "escola-nautica-blanes", "nautical-school-blanes"];
  for (const lang of NO_HUB) {
    for (const slug of slugs) {
      it(`/${lang}/${slug}`, async () => {
        const url = `/${lang}/${slug}`;
        expect(isValidSPARoute(url)).toBe(false);
        const r = await crawler(url);
        expect(r.status).toBe(404);
        expect(r.text).not.toContain(escolaNauticaHubCopy("es")!.hero.title);
      });
    }
  }
});

describe("hub: slug of another language inside es/ca/en", () => {
  it("301 to the slug of its own language, never a second URL for the same page", async () => {
    const r = await crawler("/es/nautical-school-blanes");
    expect(r.status).toBe(301);
    expect(r.headers.location).toBe(HUB.es);
    const r2 = await crawler("/en/escuela-nautica-blanes");
    expect(r2.status).toBe(301);
    expect(r2.headers.location).toBe(HUB.en);
  });

  it("the 301s keep the whole query: the school's invite links carry ref and utm_*", async () => {
    // CBRB redirects if the slug belongs to another language. A hop that dropped the query would silently lose the referral code.
    const q = "?ref=AB12CD&utm_source=whatsapp&utm_medium=invite";
    for (const [from, to] of [
      ["/es/nautical-school-blanes", HUB.es],
      ["/en/escuela-nautica-blanes", HUB.en],
      ["/ca/escuela-nautica-blanes", HUB.ca],
    ] as const) {
      const r = await crawler(`${from}${q}`);
      expect(r.status, from).toBe(301);
      expect(r.headers.location, from).toBe(`${to}${q}`);
    }
  });

  it("a third segment is not a page", async () => {
    expect(isValidSPARoute(`${HUB.es}/x`)).toBe(false);
  });
});

describe("hub in the sitemap", () => {
  it("lists exactly the three URLs, each with the three alternates and x-default to ES", async () => {
    const r = await request(app).get("/sitemap-pages.xml");
    expect(r.status).toBe(200);
    for (const url of Object.values(HUB)) expect(r.text).toContain(`<loc>${BASE}${url}</loc>`);
    for (const lang of NO_HUB) {
      expect(r.text).not.toMatch(
        new RegExp(`<loc>${BASE}/${lang}/(escuela|escola|nautical)-?[a-z-]*blanes</loc>`)
      );
    }
    const block = r.text.split("<url>").find(b => b.includes(`<loc>${BASE}${HUB.ca}</loc>`)) ?? "";
    expect(block).toContain(`hreflang="x-default" href="${BASE}${HUB.es}"`);
    expect(block).toMatch(/<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/);
  });
});

describe("the pillar of the titulin links to the hub, not out to the school", () => {
  it("es/ca/en: course block href is the internal hub path", async () => {
    const pillar = {
      es: "/es/licencia-navegacion-titulin",
      ca: "/ca/llicencia-navegacio-titulin",
      en: "/en/boat-license-course",
    } as const;
    for (const lang of ["es", "ca", "en"] as const) {
      const r = await crawler(pillar[lang]);
      expect(r.status, lang).toBe(200);
      expect(r.text, lang).toContain(`href="${HUB[lang]}"`);
      expect(r.text, lang).not.toContain(`href="${ESCOLA_NAUTICA_DOMAIN}`);
    }
  });
});
