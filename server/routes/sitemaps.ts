import fs from "fs";
import path from "path";
import type { Express } from "express";
import { storage } from "../storage";
import { isPubliclyListed, isCaptainedBoat } from "../../shared/boatData";
import {
  BOAT_PAGES_LASTMOD,
  LICENSED_LANDING_LASTMOD,
  CAPTAINED_LANDING_LASTMOD,
  TITULIN_PILLAR_LASTMOD,
  TOSSA_LANDING_LASTMOD,
  BLANES_LANDING_LASTMOD,
  SCHOOL_HUB_LASTMOD,
} from "../../shared/seoLastmod";
import { isJetSkiProduct } from "../../shared/jetskiProducts";
import { logger } from "../lib/logger";
import { registerRobotsRoutes } from "./robots";
import { requireAdminSession } from "./auth-middleware";
import { SUPPORTED_LANGUAGES, HREFLANG_CODES } from "../../shared/seoConstants";
import type { LangCode } from "../../shared/seoConstants";
import { getLocalizedPath, getSlugForPage, getSchoolHubPath, isSchoolHubLang } from "../../shared/i18n-routes";
import type { PageKey } from "../../shared/i18n-routes";
import { hasStaticTranslation } from "../seo/translatedStaticPaths";
import { OCCASION_MATRIX_ENABLED, liveMatrixCombos } from "../../shared/occasionMatrix";
import { enumerateMatrixSitemapEntries } from "../../shared/occasionMatrixPage";
import { getNativeOverride } from "../seo/nativeLanguageOverrides";
import { isRedirectedPath } from "../seo/redirects";
import { resolveBoatImagePath } from "../../shared/boatImages";
import { resolveMediaAbsoluteUrl } from "../../shared/mediaUrl";
// Static destination slugs for sitemap fallback (when DB has no published destinations)
const FALLBACK_DESTINATION_SLUGS = [
  "sa-palomera",
  "cala-sant-francesc",
  "blanes-lloret",
  "blanes-tossa",
  "costa-brava-tour",
];

const getBaseUrl = () => {
  return process.env.BASE_URL || "https://www.costabravarentaboat.com";
};

// Stable lastmod for static pages. Previously `new Date()` at server start,
// which "refreshed" every static lastmod on each restart with
// no real content change — eroding Google's trust in the sitemap. Now derived
// from the server bundle's mtime (set once per deploy build); falls back to
// boot time only when no build artifact exists (local dev).
const DEPLOY_DATE = (() => {
  // In production this file is bundled into dist/index.js (import.meta.dirname
  // = dist); in dev it lives at server/routes (the dist candidate covers a
  // previous local build, else fall back to boot time).
  const candidates = [
    path.resolve(import.meta.dirname, "index.js"),
    path.resolve(import.meta.dirname, "..", "..", "dist", "index.js"),
  ];
  for (const candidate of candidates) {
    try {
      return fs.statSync(candidate).mtime.toISOString().split("T")[0];
    } catch {
      // try next candidate
    }
  }
  return new Date().toISOString().split("T")[0];
})();

// Helper to format a date or timestamp as YYYY-MM-DD for sitemaps
const formatSitemapDate = (date?: Date | string | null): string => {
  if (!date) return DEPLOY_DATE;
  const d = typeof date === "string" ? new Date(date) : date;
  if (isNaN(d.getTime())) return DEPLOY_DATE;
  return d.toISOString().split("T")[0];
};

// Escape XML special characters to produce valid XML
const escapeXml = (str: string): string =>
  str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");

// Sitemap-eligible languages per page type. ES is always indexable (canonical).
// Home routes are fully i18n-covered in every language, so they index in all 8.
// Boat detail pages (sitemap-boats.xml) are native SSR in the 8 languages and index in all of
// them. Destinations and other DB-backed pages still render ES-only content — noindexed in
// non-ES langs via seoInjector.computeTranslationIndex, so we exclude them from the sitemap.
const ALL_LANGS: readonly LangCode[] = SUPPORTED_LANGUAGES as readonly LangCode[];
const ES_ONLY: readonly LangCode[] = ["es"];

// Compute sitemap-eligible languages for a blog post. ES is always included.
// Other langs are added only when titleByLang[lang] has real content (mirrors
// the hasTranslation check in seoInjector).
//
// When the post has a NativeLanguageOverride (authored in a non-ES language),
// the native lang + any alsoIndexable locales replace the default ES-primary
// behavior — the ES URL is noindex'd by seoInjector, so we exclude it here.
const indexableLangsForBlogPost = (post: {
  slug: string;
  titleByLang?: Record<string, string> | null;
}): readonly LangCode[] => {
  const override = getNativeOverride(post.slug, "blog");
  if (override) {
    return [override.nativeLang, ...(override.alsoIndexable ?? [])];
  }
  const titleByLang = (post.titleByLang ?? {}) as Record<string, string>;
  const langs: LangCode[] = ["es"];
  for (const lang of SUPPORTED_LANGUAGES as readonly LangCode[]) {
    if (lang === "es") continue;
    const t = titleByLang[lang];
    if (typeof t === "string" && t.trim()) langs.push(lang);
  }
  return langs;
};

// Build xhtml:link alternate tags for the given languages using subdirectory URLs.
// x-default always points to the Spanish (canonical) version.
const buildHreflangLinks = (
  baseUrl: string,
  pageKey: PageKey,
  dynamicParam?: string,
  indexableLangs: readonly LangCode[] = ALL_LANGS,
): string => {
  let links = "";
  let xDefaultPath = getLocalizedPath(pageKey, "es");
  if (dynamicParam) xDefaultPath += `/${dynamicParam}`;
  links += `    <xhtml:link rel="alternate" hreflang="x-default" href="${baseUrl}${xDefaultPath}"/>\n`;

  indexableLangs.forEach(lang => {
    const code = HREFLANG_CODES[lang as keyof typeof HREFLANG_CODES] || lang;
    let path = getLocalizedPath(pageKey, lang);
    if (dynamicParam) path += `/${dynamicParam}`;
    links += `    <xhtml:link rel="alternate" hreflang="${code}" href="${baseUrl}${path}"/>\n`;
  });
  return links;
};

// Build hreflang links for blog posts where each language may have a different slug.
// Only emits alternates for langs that have a real translation.
// For posts with a NativeLanguageOverride, x-default points to the native
// language URL instead of ES.
const buildBlogHreflangLinks = (
  baseUrl: string,
  post: { slug: string; slugByLang?: Record<string, string> | null },
  indexableLangs: readonly LangCode[],
): string => {
  let links = "";
  const override = getNativeOverride(post.slug, "blog");
  const xDefaultLang: LangCode = override ? override.nativeLang : "es";
  const xDefaultSlug = post.slugByLang?.[xDefaultLang] || post.slug;
  links += `    <xhtml:link rel="alternate" hreflang="x-default" href="${baseUrl}${getLocalizedPath("blogDetail", xDefaultLang)}/${xDefaultSlug}"/>\n`;
  indexableLangs.forEach(lang => {
    const code = HREFLANG_CODES[lang as keyof typeof HREFLANG_CODES] || lang;
    const langSlug = post.slugByLang?.[lang] || post.slug;
    links += `    <xhtml:link rel="alternate" hreflang="${code}" href="${baseUrl}${getLocalizedPath("blogDetail", lang)}/${langSlug}"/>\n`;
  });
  return links;
};

// Language-tier priority multipliers: high-traffic languages get full priority,
// secondary languages get a slight reduction to signal content importance to crawlers.
const LANG_PRIORITY_TIER: Record<string, number> = {
  es: 1.0,   // primary language
  en: 0.9,   // high traffic
  fr: 0.9,   // high traffic
  de: 0.9,   // high traffic
  nl: 0.9,   // high traffic
  ca: 0.7,   // lower traffic
  it: 0.7,   // lower traffic
  ru: 0.7,   // lower traffic
};

const getLanguagePriority = (basePriority: string, lang: string): string => {
  const base = parseFloat(basePriority);
  const tier = LANG_PRIORITY_TIER[lang] ?? 0.7;
  // Clamp between 0.1 and 1.0, round to 1 decimal
  const adjusted = Math.min(1.0, Math.max(0.1, Math.round(base * tier * 10) / 10));
  return adjusted.toFixed(1);
};

// Single source of truth for which locales a static page is indexable in:
// server/seo/translatedStaticPaths.ts (the same data seoInjector uses to decide
// noindex/canonical at request time, and prerender.ts uses to pick locales).
// Deriving here instead of a hand-kept list stops the sitemap from drifting
// out of sync with what's actually indexable. Pages not listed there fall back
// to ES-only, which is the correct default for DB-backed / untranslated pages.
const indexableLangsFor = (pageKey: PageKey): readonly LangCode[] => {
  const metaKey = `/${getSlugForPage(pageKey, "es")}`;
  const langs = ALL_LANGS.filter((l) => hasStaticTranslation(metaKey, l));
  return langs.length > 0 ? langs : ES_ONLY;
};

const generateUrlEntry = (
  baseUrl: string,
  pageKey: PageKey,
  priority: string,
  lastmod: string | null,
  changefreq?: string,
  // Omit to derive from translatedStaticPaths.ts; pass explicitly only to
  // override (e.g. home, which is fully i18n but has no static-path entry).
  indexableLangs: readonly LangCode[] = indexableLangsFor(pageKey),
): string => {
  const hreflangLinks = buildHreflangLinks(baseUrl, pageKey, undefined, indexableLangs);
  const lastmodTag = lastmod ? `\n    <lastmod>${lastmod}</lastmod>` : "";
  const changefreqTag = changefreq ? `\n    <changefreq>${changefreq}</changefreq>` : "";
  let urls = "";

  indexableLangs.forEach(lang => {
    const path = getLocalizedPath(pageKey, lang);
    const langPriority = getLanguagePriority(priority, lang);
    urls += `  <url>
    <loc>${baseUrl}${path}</loc>${lastmodTag}
    <priority>${langPriority}</priority>${changefreqTag}
${hreflangLinks}  </url>\n`;
  });

  return urls;
};

// Get the most recent date from a list of date-like values
const getMaxDate = (dates: Array<Date | string | null | undefined>): string => {
  let max = 0;
  for (const d of dates) {
    if (!d) continue;
    const ts = (typeof d === "string" ? new Date(d) : d).getTime();
    if (!isNaN(ts) && ts > max) max = ts;
  }
  return max > 0 ? new Date(max).toISOString().split("T")[0] : DEPLOY_DATE;
};

export function registerSitemapRoutes(app: Express) {
  // Register dynamic robots.txt and llms.txt routes
  registerRobotsRoutes(app);

  // IndexNow key verification
  app.get("/:key.txt", (req, res, next) => {
    const indexNowKey = process.env.INDEXNOW_KEY;
    if (indexNowKey && req.params.key === indexNowKey) {
      res.type("text/plain").send(indexNowKey);
    } else {
      next();
    }
  });

  // Sitemap Index - Main entry point with real lastmod per sub-sitemap
  app.get("/sitemap.xml", async (req, res) => {
    try {
      const baseUrl = getBaseUrl();

      // Query DB for real lastmod dates per sub-sitemap
      const [blogPosts, destinations] = await Promise.all([
        storage.getAllBlogPosts(),
        storage.getAllDestinations(),
      ]);

      const publishedPosts = blogPosts.filter(p => p.isPublished);
      const publishedDests = destinations.filter(d => d.isPublished);

      const boatsLastmod = BOAT_PAGES_LASTMOD;
      const blogLastmod = getMaxDate(
        publishedPosts.map(p => p.updatedAt || p.publishedAt || p.createdAt)
      );
      const destsLastmod = getMaxDate(
        publishedDests.map(d => (d as Record<string, any>).updatedAt || (d as Record<string, any>).createdAt)
      );

      const sitemapIndex = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>${baseUrl}/sitemap-pages.xml</loc>
    <lastmod>${DEPLOY_DATE}</lastmod>
  </sitemap>
  <sitemap>
    <loc>${baseUrl}/sitemap-boats.xml</loc>
    <lastmod>${boatsLastmod}</lastmod>
  </sitemap>
  <sitemap>
    <loc>${baseUrl}/sitemap-blog.xml</loc>
    <lastmod>${blogLastmod}</lastmod>
  </sitemap>
  <sitemap>
    <loc>${baseUrl}/sitemap-destinations.xml</loc>
    <lastmod>${destsLastmod}</lastmod>
  </sitemap>
</sitemapindex>`;

      res.set("Content-Type", "application/xml");
      res.set("Cache-Control", "public, max-age=3600");
      res.send(sitemapIndex);
    } catch (error: unknown) {
      logger.error("Error generating sitemap index", { error: error instanceof Error ? error.message : String(error) });
      res.status(500).send('<?xml version="1.0" encoding="UTF-8"?><error>Sitemap temporarily unavailable</error>');
    }
  });

  // Pages Sitemap — uses DEPLOY_DATE (stable per server lifecycle, not "today")
  app.get("/sitemap-pages.xml", async (req, res) => {
    try {
      const baseUrl = getBaseUrl();

      let sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
`;

      // Static pages mostly omit <lastmod> — Google recommends only including
      // lastmod when the date is accurate. Most static pages don't have real
      // modification dates, so faking them would erode trust in the sitemap.
      // changefreq hints help AI crawlers (Perplexity, ChatGPT) understand
      // content freshness.

      // Home is the exception: its rendered HTML (titles, JSON-LD schemas,
      // pricing range, fleet items) really does change with each deploy, so
      // DEPLOY_DATE is an accurate lastmod signal here. Indexable in every
      // language (fully i18n-covered UI + meta).
      sitemap += generateUrlEntry(baseUrl, "home", "1.0", DEPLOY_DATE, "daily", ALL_LANGS);

      // Every page below derives its indexable locales from
      // translatedStaticPaths.ts (via generateUrlEntry's default) — no per-page
      // language list to maintain. Mark a page indexable in N locales there and
      // it automatically gets N hreflang-annotated entries here. Pages absent
      // from that file fall back to ES-only.

      // Location pages
      sitemap += generateUrlEntry(baseUrl, "locationBlanes", "0.7", BLANES_LANDING_LASTMOD, "monthly");
      sitemap += generateUrlEntry(baseUrl, "locationLloret", "0.7", null, "monthly");
      sitemap += generateUrlEntry(baseUrl, "locationTossa", "0.7", TOSSA_LANDING_LASTMOD, "monthly");
      sitemap += generateUrlEntry(baseUrl, "locationMalgrat", "0.7", null, "monthly");
      sitemap += generateUrlEntry(baseUrl, "locationSantaSusanna", "0.7", null, "monthly");
      sitemap += generateUrlEntry(baseUrl, "locationCalella", "0.7", null, "monthly");
      sitemap += generateUrlEntry(baseUrl, "locationPinedaDeMar", "0.7", null, "monthly");
      sitemap += generateUrlEntry(baseUrl, "locationPalafolls", "0.7", null, "monthly");
      sitemap += generateUrlEntry(baseUrl, "locationTordera", "0.7", null, "monthly");
      sitemap += generateUrlEntry(baseUrl, "locationBarcelona", "0.7", null, "monthly");
      sitemap += generateUrlEntry(baseUrl, "locationCostaBrava", "0.9", null, "monthly");

      // Content pages
      sitemap += generateUrlEntry(baseUrl, "gallery", "0.6", null, "monthly");
      sitemap += generateUrlEntry(baseUrl, "routes", "0.7", null, "monthly");
      sitemap += generateUrlEntry(baseUrl, "giftCards", "0.6", null, "monthly");
      sitemap += generateUrlEntry(baseUrl, "pricing", "0.8", null, "weekly");
      sitemap += generateUrlEntry(baseUrl, "faq", "0.6", null, "monthly");
      sitemap += generateUrlEntry(baseUrl, "testimonials", "0.6", null, "monthly");
      sitemap += generateUrlEntry(baseUrl, "about", "0.6", null, "monthly");
      sitemap += generateUrlEntry(baseUrl, "destinations", "0.7", null, "monthly");
      sitemap += generateUrlEntry(baseUrl, "sharedSailing", "0.6", null, "monthly");
      sitemap += generateUrlEntry(baseUrl, "jetskiHub", "0.8", null, "monthly");
      sitemap += generateUrlEntry(baseUrl, "jetskiCircuito", "0.7", null, "monthly");
      sitemap += generateUrlEntry(baseUrl, "jetskiExcursion", "0.7", null, "monthly");
      sitemap += generateUrlEntry(baseUrl, "efoilBlanes", "0.7", null, "monthly");
      sitemap += generateUrlEntry(baseUrl, "scooters", "0.6", null, "monthly");
      sitemap += generateUrlEntry(baseUrl, "boatClub", "0.7", null, "monthly");
      sitemap += generateUrlEntry(baseUrl, "activities", "0.6", null, "monthly");
      sitemap += generateUrlEntry(baseUrl, "categoryCaptained", "0.8", CAPTAINED_LANDING_LASTMOD, "monthly");
      sitemap += generateUrlEntry(baseUrl, "navigationLicense", "0.8", TITULIN_PILLAR_LASTMOD, "weekly");
      sitemap += generateUrlEntry(baseUrl, "tienda", "0.6", null, "weekly");

      // Escola Nàutica Blanes hub: lives outside ROUTE_SLUGS (es/ca/en only), so it cannot go through
      // generateUrlEntry. Same locales as its translatedStaticPaths entry; x-default points to ES.
      {
        const hubLangs = ALL_LANGS.filter((l) => isSchoolHubLang(l) && hasStaticTranslation("/escuela-nautica-blanes", l));
        let hubHreflang = "";
        const esHub = getSchoolHubPath("es");
        if (esHub && hubLangs.includes("es")) {
          hubHreflang += `    <xhtml:link rel="alternate" hreflang="x-default" href="${baseUrl}${esHub}"/>\n`;
        }
        for (const lang of hubLangs) {
          hubHreflang += `    <xhtml:link rel="alternate" hreflang="${HREFLANG_CODES[lang]}" href="${baseUrl}${getSchoolHubPath(lang)}"/>\n`;
        }
        for (const lang of hubLangs) {
          sitemap += `  <url>
    <loc>${baseUrl}${getSchoolHubPath(lang)}</loc>
    <lastmod>${SCHOOL_HUB_LASTMOD}</lastmod>
    <priority>${getLanguagePriority("0.7", lang)}</priority>
    <changefreq>monthly</changefreq>
${hubHreflang}  </url>\n`;
        }
      }

      // Category pages
      sitemap += generateUrlEntry(baseUrl, "categoryLicenseFree", "0.7", null, "monthly");
      sitemap += generateUrlEntry(baseUrl, "categoryLicensed", "0.7", LICENSED_LANDING_LASTMOD, "monthly");

      // Blog index (the listing page itself; individual posts are in sitemap-blog.xml)
      sitemap += generateUrlEntry(baseUrl, "blog", "0.7", null, "weekly");

      // Activity pages
      sitemap += generateUrlEntry(baseUrl, "activitySnorkel", "0.7", null, "monthly");
      sitemap += generateUrlEntry(baseUrl, "activityFamilies", "0.7", null, "monthly");
      sitemap += generateUrlEntry(baseUrl, "activitySunset", "0.7", null, "monthly");
      sitemap += generateUrlEntry(baseUrl, "activityFishing", "0.7", null, "monthly");

      // Programmatic matrix pages (occasion × location) — gated by the master
      // switch. Locales derive from translatedStaticPaths via the combo's own
      // entry intersected with its parent pages (enumerateMatrixSitemapEntries),
      // so untranslated combos/locales never appear here.
      if (OCCASION_MATRIX_ENABLED) {
        const matrixEntries = enumerateMatrixSitemapEntries(liveMatrixCombos(), hasStaticTranslation);
        for (const entry of matrixEntries) {
          let hreflangLinks = "";
          const esAlt = entry.alternates.find((a) => a.lang === "es") ?? entry.alternates[0];
          if (esAlt) {
            hreflangLinks += `    <xhtml:link rel="alternate" hreflang="x-default" href="${baseUrl}${esAlt.path}"/>\n`;
          }
          for (const alt of entry.alternates) {
            hreflangLinks += `    <xhtml:link rel="alternate" hreflang="${HREFLANG_CODES[alt.lang]}" href="${baseUrl}${alt.path}"/>\n`;
          }
          for (const alt of entry.alternates) {
            sitemap += `  <url>
    <loc>${baseUrl}${alt.path}</loc>
    <priority>${getLanguagePriority("0.7", alt.lang)}</priority>
    <changefreq>monthly</changefreq>
${hreflangLinks}  </url>\n`;
          }
        }
      }

      // Legal pages
      sitemap += generateUrlEntry(baseUrl, "privacyPolicy", "0.3", null, "yearly");
      sitemap += generateUrlEntry(baseUrl, "termsConditions", "0.3", null, "yearly");
      sitemap += generateUrlEntry(baseUrl, "condicionesGenerales", "0.3", null, "yearly");
      sitemap += generateUrlEntry(baseUrl, "cookiesPolicy", "0.3", null, "yearly");
      sitemap += generateUrlEntry(baseUrl, "legalNotice", "0.3", null, "yearly");
      sitemap += generateUrlEntry(baseUrl, "accessibility", "0.3", null, "yearly");

      sitemap += `</urlset>`;

      res.set("Content-Type", "application/xml");
      res.set("Cache-Control", "public, max-age=3600");
      res.send(sitemap);
    } catch (error: unknown) {
      logger.error("Error generating pages sitemap", { error: error instanceof Error ? error.message : String(error) });
      res.status(500).send('<?xml version="1.0" encoding="UTF-8"?><error>Sitemap temporarily unavailable</error>');
    }
  });

  // Boats Sitemap with image tags and XML escaping
  app.get("/sitemap-boats.xml", async (req, res) => {
    try {
      const baseUrl = getBaseUrl();

      const boats = await storage.getAllBoats();
      // Jet ski / eFoil rows have their own landings; their /barco/ URLs 301 there.
      const activeBoats = boats.filter(b => isPubliclyListed(b) && !isJetSkiProduct(b.id));

      let sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
`;

      activeBoats.forEach(boat => {
        const boatSlug = (boat as Record<string, any>).slug || String(boat.id);
        // `boats` has no updated_at: manual constant, bumped when the ficha content changes.
        const boatLastmod = BOAT_PAGES_LASTMOD;
        const safeName = escapeXml(boat.name);
        const boatHreflang = buildHreflangLinks(baseUrl, "boatDetail", boatSlug, ALL_LANGS);

        // Build image tags once (shared across all language URLs)
        let imageTags = "";
        const resolvedMain = resolveBoatImagePath(boat.imageUrl) || resolveBoatImagePath(boat.id);
        if (resolvedMain) {
          const rawImageUrl = resolvedMain.startsWith("http") ? resolvedMain : `${baseUrl}${resolvedMain}`;
          const imageUrl = escapeXml(rawImageUrl);

          imageTags += `
    <image:image>
      <image:loc>${imageUrl}</image:loc>
      <image:caption>${isCaptainedBoat(boat.id) ? `Excursion en barco con patron ${safeName} en Blanes Costa Brava` : `Alquiler barco ${safeName} en Blanes Costa Brava`}</image:caption>
      <image:title>${safeName} - Costa Brava Rent a Boat</image:title>
    </image:image>`;
        }

        if (boat.imageGallery && Array.isArray(boat.imageGallery)) {
          const seen = new Set<string>();
          boat.imageGallery.forEach((galleryImg, index) => {
            const resolvedGallery = resolveBoatImagePath(galleryImg);
            if (!resolvedGallery) return;
            const rawGalleryUrl = resolvedGallery.startsWith("http") ? resolvedGallery : `${baseUrl}${resolvedGallery}`;
            if (seen.has(rawGalleryUrl)) return;
            seen.add(rawGalleryUrl);
            const galleryUrl = escapeXml(rawGalleryUrl);

            imageTags += `
    <image:image>
      <image:loc>${galleryUrl}</image:loc>
      <image:caption>${safeName} - Foto ${index + 1} - Alquiler barco en Blanes Costa Brava</image:caption>
      <image:title>${safeName} - Galeria ${index + 1} - Costa Brava Rent a Boat</image:title>
    </image:image>`;
          });
        }

        ALL_LANGS.forEach(lang => {
          const boatPath = getLocalizedPath("boatDetail", lang) + `/${boatSlug}`;
          const boatPriority = getLanguagePriority("0.8", lang);
          sitemap += `  <url>
    <loc>${baseUrl}${boatPath}</loc>
    <lastmod>${boatLastmod}</lastmod>
    <priority>${boatPriority}</priority>
    <changefreq>weekly</changefreq>${imageTags}
${boatHreflang}  </url>
`;
        });
      });

      sitemap += `</urlset>`;

      res.set("Content-Type", "application/xml");
      res.set("Cache-Control", "public, max-age=3600");
      res.send(sitemap);
    } catch (error: unknown) {
      logger.error("Error generating boats sitemap", { error: error instanceof Error ? error.message : String(error) });
      res.status(500).send('<?xml version="1.0" encoding="UTF-8"?><error>Sitemap temporarily unavailable</error>');
    }
  });

  // Blog Sitemap with XML escaping
  app.get("/sitemap-blog.xml", async (req, res) => {
    try {
      const baseUrl = getBaseUrl();

      const blogPosts = await storage.getAllBlogPosts();
      const publishedBlogPosts = blogPosts.filter(post => post.isPublished);

      let sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
`;

      const now = Date.now();
      publishedBlogPosts.forEach(post => {
        const rawDate = post.updatedAt || post.publishedAt || post.createdAt;
        const postDate = formatSitemapDate(rawDate);
        const ageMs = rawDate ? now - new Date(String(rawDate)).getTime() : Infinity;
        const ageDays = ageMs / (1000 * 60 * 60 * 24);
        const priority = ageDays < 30 ? "0.9" : ageDays < 90 ? "0.8" : "0.7";
        const blogChangefreq = ageDays < 30 ? "weekly" : ageDays < 90 ? "monthly" : "yearly";

        // Blog posts opt into non-ES langs only when titleByLang[lang] has real
        // translated content; everything else defaults to ES-only.
        const postLangs = indexableLangsForBlogPost(post as { slug: string; titleByLang?: Record<string, string> | null });
        const postHreflang = buildBlogHreflangLinks(baseUrl, post, postLangs);

        // Build image tag if featured image exists (with XML escaping)
        let imageTag = "";
        const rawImageUrl = resolveMediaAbsoluteUrl(post.featuredImage, baseUrl);
        if (rawImageUrl) {
          const imageUrl = escapeXml(rawImageUrl);
          const safeTitle = escapeXml(post.title);

          imageTag = `
    <image:image>
      <image:loc>${imageUrl}</image:loc>
      <image:caption>${safeTitle} - Blog Costa Brava Rent a Boat</image:caption>
      <image:title>${safeTitle}</image:title>
    </image:image>`;
        }

        // Emit one <url> only for sitemap-eligible langs (ES + translated).
        postLangs.forEach(lang => {
          const postSlug = (post as Record<string, unknown>).slugByLang
            ? ((post as Record<string, unknown>).slugByLang as Record<string, string>)[lang] || post.slug
            : post.slug;
          const blogPath = getLocalizedPath("blogDetail", lang) + `/${postSlug}`;
          // A post that the redirect middleware 301s (e.g. the Tossa duplicates) must not be
          // announced: the sitemap lists canonical, 200 URLs only.
          if (isRedirectedPath(blogPath)) return;
          const blogPriority = getLanguagePriority(priority, lang);
          sitemap += `  <url>
    <loc>${baseUrl}${blogPath}</loc>
    <lastmod>${postDate}</lastmod>
    <priority>${blogPriority}</priority>
    <changefreq>${blogChangefreq}</changefreq>${imageTag}
${postHreflang}  </url>
`;
        });
      });

      sitemap += `</urlset>`;

      res.set("Content-Type", "application/xml");
      res.set("Cache-Control", "public, max-age=3600");
      res.send(sitemap);
    } catch (error: unknown) {
      logger.error("Error generating blog sitemap", { error: error instanceof Error ? error.message : String(error) });
      res.status(500).send('<?xml version="1.0" encoding="UTF-8"?><error>Sitemap temporarily unavailable</error>');
    }
  });

  // Destinations Sitemap with image tags and XML escaping
  // Uses DB destinations if available, otherwise falls back to boatRoutes static data
  app.get("/sitemap-destinations.xml", async (req, res) => {
    try {
      const baseUrl = getBaseUrl();

      const destinations = await storage.getAllDestinations();
      const publishedDestinations = destinations.filter(dest => dest.isPublished);

      let sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
`;

      if (publishedDestinations.length > 0) {
        // Generate entries from DB destinations
        publishedDestinations.forEach(destination => {
          const destLastmod = formatSitemapDate((destination as Record<string, any>).updatedAt || (destination as Record<string, any>).createdAt);
          const safeName = escapeXml(destination.name);
          // Destination content is ES-only; non-ES langs are noindex+canonical→ES.
          const destHreflang = buildHreflangLinks(baseUrl, "destinationDetail", destination.slug, ES_ONLY);

          // Build image tag once (shared across all language URLs)
          let imageTag = "";
          const rawImageUrl = resolveMediaAbsoluteUrl(destination.featuredImage, baseUrl);
          if (rawImageUrl) {
            const imageUrl = escapeXml(rawImageUrl);

            imageTag = `
    <image:image>
      <image:loc>${imageUrl}</image:loc>
      <image:caption>${safeName} - Destino Costa Brava cerca de Blanes</image:caption>
      <image:title>${safeName} - Costa Brava</image:title>
    </image:image>`;
          }

          // Emit only the ES URL — non-ES are noindexed.
          ES_ONLY.forEach(lang => {
            const destPath = getLocalizedPath("destinationDetail", lang) + `/${destination.slug}`;
            const destPriority = getLanguagePriority("0.7", lang);
            sitemap += `  <url>
    <loc>${baseUrl}${destPath}</loc>
    <lastmod>${destLastmod}</lastmod>
    <priority>${destPriority}</priority>
    <changefreq>monthly</changefreq>${imageTag}
${destHreflang}  </url>
`;
          });
        });
      } else {
        // Fallback: generate entries from static destination slugs (ES-only).
        FALLBACK_DESTINATION_SLUGS.forEach(slug => {
          const destHreflang = buildHreflangLinks(baseUrl, "destinationDetail", slug, ES_ONLY);

          ES_ONLY.forEach(lang => {
            const destPath = getLocalizedPath("destinationDetail", lang) + `/${slug}`;
            const destPriority = getLanguagePriority("0.7", lang);
            sitemap += `  <url>
    <loc>${baseUrl}${destPath}</loc>
    <lastmod>${DEPLOY_DATE}</lastmod>
    <priority>${destPriority}</priority>
    <changefreq>monthly</changefreq>
${destHreflang}  </url>
`;
          });
        });
      }

      sitemap += `</urlset>`;

      res.set("Content-Type", "application/xml");
      res.set("Cache-Control", "public, max-age=3600");
      res.send(sitemap);
    } catch (error: unknown) {
      logger.error("Error generating destinations sitemap", { error: error instanceof Error ? error.message : String(error) });
      res.status(500).send('<?xml version="1.0" encoding="UTF-8"?><error>Sitemap temporarily unavailable</error>');
    }
  });

  // CWV summary — admin dashboard for Core Web Vitals (last 7 days)
  app.get("/api/admin/cwv-summary", requireAdminSession, async (_req, res) => {
    try {
      const { getCwvSummary } = await import("../seo/collectors/cwv");
      const summary = await getCwvSummary();

      let hasAlert = false;
      for (const page of summary) {
        for (const metric of Object.values(page.metrics)) {
          if (metric.rating === "poor") {
            hasAlert = true;
            break;
          }
        }
        if (hasAlert) break;
      }

      res.json({ summary, hasAlert });
    } catch (error: unknown) {
      logger.error("Error fetching CWV summary", { error: error instanceof Error ? error.message : String(error) });
      res.status(500).json({ message: "Error al obtener resumen de CWV" });
    }
  });

  // CWV beacon — receives Core Web Vitals data from client (via navigator.sendBeacon)
  app.post("/api/cwv-beacon", async (req, res) => {
    try {
      const body = req.body;
      if (!body || typeof body !== "object") {
        return res.status(204).end(); // silently accept malformed beacons
      }
      const { page, name, value, rating, deviceType, navigationType, connectionType } = body;
      if (!page || !name || typeof value !== "number" || !isFinite(value)) {
        return res.status(204).end();
      }
      const validMetrics = ["CLS", "LCP", "INP", "TTFB", "FCP"];
      if (!validMetrics.includes(name)) {
        return res.status(204).end();
      }
      const { recordCwvBeacon } = await import("../seo/collectors/cwv");
      await recordCwvBeacon({ page, name, value, rating, deviceType, navigationType, connectionType });
      res.status(204).end();
    } catch (error) {
      logger.warn("CWV beacon recording failed", { error: error instanceof Error ? error.message : String(error) });
      res.status(204).end(); // never return 500 for beacons — they're fire-and-forget
    }
  });
}
