import { AI_CONNECTOR_INTRO, AI_CONNECTOR_PATH, AI_CONNECTOR_SECTIONS, AI_CONNECTOR_TITLE } from "../shared/aiConnectorDocs";
import fs from "fs";
import path from "path";
import type { Request, Response } from "express";
import { storage } from "./storage";
import { db } from "./db";
import { seoMeta } from "../shared/schema";
import { eq, and } from "drizzle-orm";
import { SUPPORTED_LANGUAGES, HREFLANG_CODES, type LangCode } from "../shared/seoConstants";
import { isValidLang, resolveSlug, getSlugForPage, getLocalizedPath, switchLanguagePath, isForeignLanguageSlug, isDynamicContentPath, isAppPagePath, DYNAMIC_PAGE_KEYS, DETAIL_ONLY_PAGE_KEYS, SCHOOL_HUB_META_KEY, getSchoolHubPath, isSchoolHubSlug, isSchoolHubLang, type PageKey } from "../shared/i18n-routes";
import { twMerge } from "tailwind-merge";
import { FRAMED, HOME_HERO, homeTitleEm, keepBoatClub } from "../shared/framedHero";
import { logger } from "./lib/logger";
import { boatRoutes } from "../shared/routesData";
import { aboutCopy, aboutCopyPostEra } from "../client/src/data/aboutCopy";
import { normalizeBlogHref } from "../shared/blogLinks";
import { retiredBoatTarget } from "./seo/redirects";
import { resolveBoatImagePath, BOAT_IMAGE_WIDTH, BOAT_IMAGE_HEIGHT } from "../shared/boatImages";
import { resolveMediaPath } from "../shared/mediaUrl";
import { translateBoatText, translateBoatSpec } from "../shared/boatTextTranslations";
import { boatFaqPricing, boatFromPriceLabel, boatIncludedItems, buildBoatOffer, buildBoatPageMeta } from "../shared/boatPageMeta";
import { buildBoatFaqItems, buildBoatFaqTitle, type BoatFaqText } from "../shared/boatFaqBuilder";
import { isAICrawler as isAICrawlerShared } from "./seo/constants";
import { authorToPersonSchema, DEFAULT_AUTHOR, AUTHORS } from "../shared/authors";
import { BUSINESS_RATING_STR, BUSINESS_REVIEW_COUNT_STR, BUSINESS_STREET, CANCELLATION_POLICY_ES, CANCELLATION_TERMS_BULLETS_ES, COMMERCIAL_GUARANTEE_DISCLAIMER_ES, GBP_PROFILE_URL, INSURANCE_SCOPE_ES, INSURANCE_SEATS_LIMIT_ES } from "../shared/businessProfile";
import { buildCoreFacts } from "../shared/aiCitationFacts";
import { computeFaqVars, substituteFaqVars, type FaqVars } from "../shared/faqVars";
import { BOAT_DATA, BASELINE_INACTIVE_BOAT_IDS, CAPTAINED_BOAT_IDS, applyFleetStatsToText, boatDataRequiresLicense, boatIncludesFuel, isCaptainedBoat, isPubliclyListed } from "../shared/boatData";
import { filterActivePrices, getMaximumDuration } from "../shared/pricing";
import { BOAT_CLUB_DUO_INDEX, BOAT_CLUB_MONTHLY_EUR, BOAT_CLUB_OFFSEASON_MONTHLY_EUR, BOAT_CLUB_OFFSEASON_MONTHS, BOAT_CLUB_OUTING_TRIPS, boatClubCostPerOuting, boatClubOffersJsonLd } from "../shared/boatClubPricing";
import { isJetSkiProduct, JETSKI_PRODUCTS, type JetSkiProduct } from "../shared/jetskiProducts";
import { getFleetStats, getSegmentPriceRange } from "./lib/fleetStatsCache";
import { getShopStats } from "./lib/shopStatsCache";
import { ACTIVITATUM_PICKS, activitatumPicksBySlot, activitatumTopicUrl, activitatumUrl } from "../shared/activitatumLinks";
import { CARABELA, COASTRENT_DOMAIN, COASTRENT_ORG_ID, carabelaOpen, carabelaPosJsonLd, coastrentUrl, type CoastrentSurface } from "../shared/coastrentLinks";
import { ESCOLA_NAUTICA_DOMAIN, SCHOOL_MAILBOX, escolaNauticaHandoff, escolaNauticaHubLinks, escolaNauticaUrl } from "../shared/escolaNauticaLinks";
import { ESCOLA_NAUTICA_HUB_LANGS, SCHOOL_PRICES, escolaNauticaHubCopy, schoolHubJsonLd, schoolPrice } from "../shared/escolaNauticaHub";
import { schoolPlansCopy } from "../shared/escolaNauticaPlans";
import { SEASON_YEAR, eraCopy, isLicenseFreeEraActive, townBodiesLive } from "../shared/constants";
import { postEraMeta } from "../shared/postEraMeta";
import { SHOP_PRODUCTS } from "../shared/shopData";
import { NAUTICAL_GLOSSARY_ES } from "../shared/nauticalGlossary";
import { getNativeOverride, type NativeLanguageOverride } from "./seo/nativeLanguageOverrides";
import { hasStaticTranslation } from "./seo/translatedStaticPaths";
import { shouldNoindexThinContent } from "./seo/thinContentGuard";
import { OCCASION_MATRIX_ENABLED, liveMatrixCombos, type MatrixCombo, type MatrixLocationKey } from "../shared/occasionMatrix";
import { resolveMatrixSlug, resolveMatrixCombo, matrixSlug, matrixPath, comboId } from "../shared/occasionMatrixPage";
import { get404Meta } from "./seo/helpers";
import { getCurrentStats } from "./lib/businessStatsCache";

// Per-locale i18n bundles imported from the client to drive native-language
// SSR body fallback. Type-only import follows the pattern proven by
// scripts/validate-translations.ts (lines 11-18). esbuild bundles these
// statically (each ~200KB; only the keys actually accessed survive
// dead-code elimination on a small subset of branches).
import { SEO_CONFIGS } from "../client/src/utils/seo-config";
import { es as i18nEs } from "../client/src/i18n/es";
import { en as i18nEn } from "../client/src/i18n/en";
import { ca as i18nCa } from "../client/src/i18n/ca";
import { fr as i18nFr } from "../client/src/i18n/fr";
import { de as i18nDe } from "../client/src/i18n/de";
import { nl as i18nNl } from "../client/src/i18n/nl";
import { it as i18nIt } from "../client/src/i18n/it";
import { ru as i18nRu } from "../client/src/i18n/ru";

const I18N_BY_LANG: Record<LangCode, typeof i18nEs> = {
  es: i18nEs, en: i18nEn, ca: i18nCa, fr: i18nFr,
  de: i18nDe, nl: i18nNl, it: i18nIt, ru: i18nRu,
};

/** The FAQ page's questions with live figures, for its SSR and the public MCP server. */
export async function getFaqItems(lang: LangCode): Promise<Array<{ question: string; answer: string }>> {
  let vars: FaqVars;
  try {
    vars = computeFaqVars(await storage.getAllBoats());
  } catch {
    vars = computeFaqVars(undefined); // static catalog fallbacks
  }
  const items = { ...(i18nEs.faqPage?.items ?? {}), ...((I18N_BY_LANG[lang] ?? i18nEs).faqPage?.items ?? {}) } as Record<
    string,
    { question: string; answer: string }
  >;
  return Object.values(items).map((i) => ({ question: i.question, answer: substituteFaqVars(i.answer, vars) }));
}

const BASE_URL = process.env.BASE_URL || "https://www.costabravarentaboat.com";

// AI crawler detection — re-exported from shared constants so other modules
// (aiBotLogger middleware, admin endpoints) can import a single canonical fn.
export const isAICrawler = isAICrawlerShared;

interface SEOMeta {
  title: string;
  description: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  ogImageAlt?: string;
  ogImageWidth?: number;
  ogImageHeight?: number;
  ogType?: string;
  twitterTitle?: string;
  twitterDescription?: string;
  articleMeta?: {
    publishedTime?: string;
    modifiedTime?: string;
    author?: string;
    section?: string;
    tags?: string[];
  };
}

// Default og:image:alt per language, used when a resolver doesn't provide a
// page-specific alt. Matches the generic brand image in client/index.html.
const DEFAULT_OG_IMAGE_ALT: Record<LangCode, string> = {
  es: "Costa Brava Rent a Boat - Alquiler de barcos en Puerto de Blanes",
  en: "Costa Brava Rent a Boat - Boat rental at Blanes Port",
  ca: "Costa Brava Rent a Boat - Lloguer de vaixells al Port de Blanes",
  fr: "Costa Brava Rent a Boat - Location de bateaux au Port de Blanes",
  de: "Costa Brava Rent a Boat - Bootsverleih im Hafen von Blanes",
  nl: "Costa Brava Rent a Boat - Botenverhuur in de haven van Blanes",
  it: "Costa Brava Rent a Boat - Noleggio barche al Porto di Blanes",
  ru: "Costa Brava Rent a Boat - Аренда лодок в порту Бланес",
};


// Escape special HTML attribute characters
function esc(str: unknown): string {
  // Defensive: callers pass numbers (boat.capacity) and other non-strings; coerce
  // to string before escaping so a TypeError doesn't bubble up and silently
  // crash the seoInjector boat handler (which would 404 the canonical /es/barco/X).
  return String(str ?? "").replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// Fetch SEO meta overrides from the database (seo_meta table).
// Returns null on miss or error so callers can fall back to hardcoded values.
// Cached with a 5-minute TTL to avoid hitting the DB on every page request.
const dbMetaCache = new Map<string, { data: { title?: string; description?: string; keywords?: string } | null; timestamp: number }>();
const DB_META_CACHE_TTL = 5 * 60 * 1000; // 5 minutes

async function getDbMeta(pagePath: string, lang: string): Promise<{ title?: string; description?: string; keywords?: string } | null> {
  const cacheKey = `${pagePath}::${lang}`;
  const now = Date.now();
  const cached = dbMetaCache.get(cacheKey);
  if (cached && now - cached.timestamp < DB_META_CACHE_TTL) {
    return cached.data;
  }

  try {
    const [meta] = await db
      .select()
      .from(seoMeta)
      .where(and(eq(seoMeta.page, pagePath), eq(seoMeta.language, lang)))
      .limit(1);
    const result = meta ? {
      title: meta.title || undefined,
      description: meta.description || undefined,
      keywords: meta.keywords || undefined,
    } : null;

    dbMetaCache.set(cacheKey, { data: result, timestamp: now });

    // Evict oldest entry if cache grows too large
    if (dbMetaCache.size > 200) {
      const oldestKey = dbMetaCache.keys().next().value;
      if (oldestKey) dbMetaCache.delete(oldestKey);
    }

    return result;
  } catch {
    return null;
  }
}

type JetskiCopyKey = "circuito" | "excursion" | "efoil";

// Jet ski / eFoil landing pages. Built from i18n jetskiLanding
// so all 8 locales get a native title/description derived from the hero copy.
function buildJetskiStaticMeta(
  copyKey: JetskiCopyKey,
  minPrice: number,
): Partial<Record<LangCode, SEOMeta>> {
  const out: Partial<Record<LangCode, SEOMeta>> = {};
  for (const lang of Object.keys(I18N_BY_LANG) as LangCode[]) {
    const jl = (I18N_BY_LANG[lang] ?? i18nEs).jetskiLanding;
    const product = jl[copyKey];
    if (!product) continue;
    const fromLabel = jl.fromLabel;
    // Prefer the keyword-rich seoTitle ("alquiler moto de agua…") when present;
    // fall back to the hero title + price for older locales.
    out[lang] = {
      title: product.seoTitle || `${product.hero.title} | ${fromLabel} ${minPrice}€ · Blanes`,
      description: product.hero.subtitle,
    };
  }
  return out;
}

// ---- Jet ski / eFoil SSR bodies -------------------------------------------
// Prerender is inactive in production, so this HTML is ALL that non-JS
// crawlers (GPTBot, ClaudeBot, PerplexityBot...) see of these pages. It mirrors
// the visible page: prices from the catalogue (never hand-typed), how it works,
// requirements, what's included, the FAQ as text, and real <a> links to the
// sibling experiences and the hub.
const JETSKI_COPY_KEY_BY_PAGE: Record<string, JetskiCopyKey> = {
  jetskiCircuito: "circuito",
  jetskiExcursion: "excursion",
  efoilBlanes: "efoil",
};

function jetskiPriceTableHtml(product: JetSkiProduct, lang: LangCode): string {
  const jl = (I18N_BY_LANG[lang] ?? i18nEs).jetskiLanding;
  const hasTwo = product.slots.some((sl) => sl.price2);
  const head = `<tr><th>${esc(jl.priceColDuration ?? "Duración")}</th><th>${esc(jl.priceColOne ?? "1 persona")}</th>${hasTwo ? `<th>${esc(jl.priceColTwo ?? "2 personas")}</th>` : ""}</tr>`;
  const rows = product.slots
    .map((sl) => `<tr><td>${esc(sl.label)}</td><td>${sl.price} €</td>${hasTwo ? `<td>${sl.price2 ? `${sl.price2} €` : "-"}</td>` : ""}</tr>`)
    .join("\n");
  return `<table>\n<thead>${head}</thead>\n<tbody>\n${rows}\n</tbody>\n</table>`;
}

function jetskiProductLabel(product: JetSkiProduct, lang: LangCode): string {
  const key = JETSKI_COPY_KEY_BY_PAGE[product.pageKey];
  const jl = (I18N_BY_LANG[lang] ?? i18nEs).jetskiLanding;
  return (key && jl[key]?.navLabel) || product.name;
}

// ---------------------------------------------------------------------------
// Internal links for the JS-less crawler (GPTBot, ClaudeBot, PerplexityBot, Googlebot without JS).
// Production serves this shell, not a prerender, so a link that only exists after hydration
// does not exist for them. Labels come from i18n keys that already exist in the 8 locales;
// hrefs are always /{lang}/{slug of that lang} via getLocalizedPath, never /barcos.
// Never link categoryLicenseFree (the licence-free fleet is retired) nor the sister school
// (that goes through escolaNauticaHandoff, only es/ca/en).
// ---------------------------------------------------------------------------
export type InternalLinkKey =
  | "home" | "destinations" | "licensed" | "captained" | "titulin" | "boatClub" | "pricing" | "blanes" | "lloret" | "tossa" | "costaBrava"
  | `boat:${string}`
  | `activity:${"activitySnorkel" | "activityFamilies" | "activitySunset" | "activityFishing"}`;

/** Self-drive boats sold today (3): licence required, not the captained excursion, not retired. */
export const LICENSED_BOAT_IDS: readonly string[] = Object.values(BOAT_DATA)
  .filter((b) => boatDataRequiresLicense(b) && !isCaptainedBoat(b.id) && !BASELINE_INACTIVE_BOAT_IDS.includes(b.id))
  .map((b) => b.id);
export const CAPTAINED_BOAT_ID: string = Array.from(CAPTAINED_BOAT_IDS)[0];

function internalLink(lang: LangCode, key: InternalLinkKey): { href: string; label: string } {
  const t = I18N_BY_LANG[lang] ?? i18nEs;
  switch (key) {
    case "home": return { href: getLocalizedPath("home", lang), label: t.nav.home };
    case "destinations": return { href: getLocalizedPath("destinations", lang), label: t.footer?.destinations ?? "" };
    case "licensed": return { href: getLocalizedPath("categoryLicensed", lang), label: t.features.exploreLinks?.licensed ?? i18nEs.features.exploreLinks?.licensed ?? "" };
    case "captained": return { href: getLocalizedPath("categoryCaptained", lang), label: t.captainedPage?.crossLinkLabel ?? "" };
    case "titulin": return { href: getLocalizedPath("navigationLicense", lang), label: t.navigationLicensePage?.navLabel ?? "" };
    case "boatClub": return { href: getLocalizedPath("boatClub", lang), label: t.boatClubPage?.navLabel ?? "" };
    case "pricing": return { href: getLocalizedPath("pricing", lang), label: t.categoryLicensed?.linksPricing ?? "" };
    case "blanes": return { href: getLocalizedPath("locationBlanes", lang), label: t.categoryLicensed?.linksBlanes ?? "" };
    case "lloret": return { href: getLocalizedPath("locationLloret", lang), label: t.locationPages?.lloret?.hero?.title ?? "" };
    case "costaBrava": return { href: getLocalizedPath("locationCostaBrava", lang), label: t.locationPages?.costaBrava?.hero?.title ?? "" };
    case "tossa": return { href: getLocalizedPath("locationTossa", lang), label: t.categoryLicensed?.linksTossa ?? "" };
    default: {
      if (key.startsWith("activity:")) {
        const page = key.slice("activity:".length) as "activitySnorkel" | "activityFamilies" | "activitySunset" | "activityFishing";
        return { href: getLocalizedPath(page, lang), label: t[page]?.heroTitle ?? "" };
      }
      const id = key.slice("boat:".length);
      return { href: getLocalizedPath("boatDetail", lang, { slug: id }), label: translateBoatText(BOAT_DATA[id]?.name ?? id, lang) };
    }
  }
}

export function internalLinksHtml(lang: LangCode, keys: InternalLinkKey[]): string {
  const t = I18N_BY_LANG[lang] ?? i18nEs;
  const items = keys.map((k) => internalLink(lang, k)).filter((l) => l.label);
  if (items.length === 0) return "";
  return `<nav aria-label="${esc(t.categoryLicensed?.linksTitle ?? "")}">\n<ul>\n${items
    .map((l) => `<li><a href="${esc(l.href)}">${esc(l.label)}</a></li>`)
    .join("\n")}\n</ul>\n</nav>`;
}

function jetskiFaqHtml(title: string, faq: { q: string; a: string }[]): string {
  if (faq.length === 0) return "";
  return `<h2>${esc(title)}</h2>\n<dl>\n${faq.map((f) => `<dt>${esc(f.q)}</dt><dd>${esc(f.a)}</dd>`).join("\n")}\n</dl>`;
}

export function buildJetskiLandingBody(product: JetSkiProduct, lang: LangCode): string {
  const t = I18N_BY_LANG[lang] ?? i18nEs;
  const jl = t.jetskiLanding;
  const key = JETSKI_COPY_KEY_BY_PAGE[product.pageKey];
  const c = key ? jl[key] : undefined;
  const included = c?.included?.length ? c.included : product.included;
  const siblings = JETSKI_PRODUCTS.filter((p) => p.id !== product.id);
  const links = [
    `<li><a href="${BASE_URL}${getLocalizedPath("jetskiHub", lang)}">${esc(t.jetskiHub?.hero?.title ?? t.jetskiHub?.navLabel)}</a></li>`,
    ...siblings.map((p) => {
      const sk = JETSKI_COPY_KEY_BY_PAGE[p.pageKey];
      const sub = (sk && jl[sk]?.hero?.subtitle) || p.subtitle;
      const minPrice = Math.min(...p.slots.map((sl) => sl.price));
      return `<li><a href="${BASE_URL}${getLocalizedPath(p.pageKey as PageKey, lang)}">${esc(jetskiProductLabel(p, lang))}</a>: ${esc(sub)} ${esc(jl.fromLabel)} ${minPrice} €.</li>`;
    }),
    `<li><a href="${BASE_URL}${getLocalizedPath("locationBlanes", lang)}">${esc(t.relatedContent?.items?.efoilBlanes?.[3]?.title ?? "Blanes")}</a></li>`,
  ];
  return [
    `<h1>${esc(c?.hero?.title ?? product.name)}</h1>`,
    `<p>${esc(c?.hero?.subtitle ?? product.subtitle)}</p>`,
    c?.intro ? `<p>${esc(c.intro)}</p>` : "",
    `<h2>${esc(jl.slotsTitle)}</h2>`,
    jetskiPriceTableHtml(product, lang),
    c?.how?.length ? `<h2>${esc(c.howTitle ?? "")}</h2>\n${c.how.map((para) => `<p>${esc(para)}</p>`).join("\n")}` : "",
    c?.requirements?.length ? `<h2>${esc(jl.requirementsTitle ?? "")}</h2>\n<ul>\n${c.requirements.map((r) => `<li>${esc(r)}</li>`).join("\n")}\n</ul>` : "",
    included.length ? `<h2>${esc(jl.includedTitle)}</h2>\n<ul>\n${included.map((r) => `<li>${esc(r)}</li>`).join("\n")}\n</ul>` : "",
    jetskiFaqHtml(jl.faqTitle, c?.faq ?? []),
    `<h2>${esc(jl.moreTitle ?? "")}</h2>\n<ul>\n${links.join("\n")}\n</ul>`,
    `<p><a href="https://wa.me/34611500372">${esc(jl.ctaRequest)}</a></p>`,
  ].filter(Boolean).join("\n");
}

export function buildJetskiHubBody(lang: LangCode): string {
  const t = I18N_BY_LANG[lang] ?? i18nEs;
  const hub = t.jetskiHub;
  const jl = t.jetskiLanding;
  const products = JETSKI_PRODUCTS.map((p) => {
    const key = JETSKI_COPY_KEY_BY_PAGE[p.pageKey];
    const c = key ? jl[key] : undefined;
    const href = `${BASE_URL}${getLocalizedPath(p.pageKey as PageKey, lang)}`;
    const minPrice = Math.min(...p.slots.map((sl) => sl.price));
    return `<h3><a href="${href}">${esc(jetskiProductLabel(p, lang))}</a></h3>\n<p>${esc(c?.hero?.subtitle ?? p.subtitle)} ${esc(jl.fromLabel)} ${minPrice} €.</p>`;
  });
  const prices = JETSKI_PRODUCTS.map((p) => `<h3>${esc(jetskiProductLabel(p, lang))}</h3>\n${jetskiPriceTableHtml(p, lang)}`);
  return [
    `<h1>${esc(hub.hero.title)}</h1>`,
    `<p>${esc(hub.hero.subtitle)}</p>`,
    hub.intro ? `<p>${esc(hub.intro)}</p>` : "",
    `<h2>${esc(hub.productsTitle)}</h2>`,
    ...products,
    hub.pricesTitle ? `<h2>${esc(hub.pricesTitle)}</h2>` : "",
    ...prices,
    ...(hub.guide ?? []).map((g) => `<h2>${esc(g.title)}</h2>\n<p>${esc(g.text)}</p>`),
    jetskiFaqHtml(hub.faqTitle, hub.faq ?? []),
    `<p><a href="https://wa.me/34611500372">${esc(jl.ctaRequest)}</a></p>`,
  ].filter(Boolean).join("\n");
}

const JETSKI_LANDING_BY_META_KEY: Record<string, JetSkiProduct> = Object.fromEntries(
  JETSKI_PRODUCTS.map((p) => [`/${getSlugForPage(p.pageKey as PageKey, "es")}`, p]),
);

const JETSKI_AREA_SERVED = ["Blanes", "Lloret de Mar", "Tossa de Mar", "Malgrat de Mar", "Santa Susanna"].map((name) => ({
  "@type": "City",
  name,
}));

// Jet ski hub/category page ("alquiler de moto de agua en Blanes"), head term.
function buildJetskiHubStaticMeta(): Partial<Record<LangCode, SEOMeta>> {
  const out: Partial<Record<LangCode, SEOMeta>> = {};
  for (const lang of Object.keys(I18N_BY_LANG) as LangCode[]) {
    const hub = (I18N_BY_LANG[lang] ?? i18nEs).jetskiHub;
    out[lang] = { title: hub.seoTitle, description: hub.hero.subtitle };
  }
  return out;
}

// Scooter rental bridge page (Coast Rent, Lloret de Mar). Copy lives in i18n
// scootersPage, so all 8 locales get a native title/description.
function buildScootersStaticMeta(): Partial<Record<LangCode, SEOMeta>> {
  const out: Partial<Record<LangCode, SEOMeta>> = {};
  for (const lang of Object.keys(I18N_BY_LANG) as LangCode[]) {
    const sp = (I18N_BY_LANG[lang] ?? i18nEs).scootersPage;
    out[lang] = { title: sp.seoTitle, description: sp.seoDescription };
  }
  return out;
}

// Boat Club landing (pre-launch waitlist). Copy lives in i18n boatClubPage, so all 8 locales
// get a native title/description and the client SEO config mirrors it automatically.
/** Boat Club copy marks one link per string as "[[text]]": an <a> in the body, plain text in JSON-LD. */
const linkMarked = (text: string, href: string) => esc(text).replace(/\[\[(.+?)\]\]/, `<a href="${href}">$1</a>`);
const unmark = (text: string) => text.replace(/\[\[(.+?)\]\]/g, "$1");

function buildBoatClubStaticMeta(): Partial<Record<LangCode, SEOMeta>> {
  const out: Partial<Record<LangCode, SEOMeta>> = {};
  for (const lang of Object.keys(I18N_BY_LANG) as LangCode[]) {
    const sp = (I18N_BY_LANG[lang] ?? i18nEs).boatClubPage;
    out[lang] = { title: sp.seoTitle, description: sp.seoDescription };
  }
  return out;
}

// Activities bridge page (Activitatum, sister agency). Same shape as the
// scooters one: copy lives in i18n activitiesPage, so all 8 locales get a
// native title/description.
function buildActivitiesStaticMeta(): Partial<Record<LangCode, SEOMeta>> {
  const out: Partial<Record<LangCode, SEOMeta>> = {};
  for (const lang of Object.keys(I18N_BY_LANG) as LangCode[]) {
    const ap = (I18N_BY_LANG[lang] ?? i18nEs).activitiesPage ?? i18nEs.activitiesPage!;
    out[lang] = { title: ap.seoTitle, description: ap.seoDescription };
  }
  return out;
}

// Captained private excursion landing ("alquiler de barco con patrón"). Meta
// comes from the same i18n keys the page renders (captainedPage), so SSR and
// client can never drift; {rating} resolves to the live GBP rating constant.
function buildCaptainedStaticMeta(): Partial<Record<LangCode, SEOMeta>> {
  const out: Partial<Record<LangCode, SEOMeta>> = {};
  for (const lang of Object.keys(I18N_BY_LANG) as LangCode[]) {
    const cap = (I18N_BY_LANG[lang] ?? i18nEs).captainedPage ?? i18nEs.captainedPage!;
    out[lang] = {
      title: cap.seoTitle,
      description: cap.seoDescription.replace("{rating}", BUSINESS_RATING_STR),
    };
  }
  return out;
}

// Navigation licence (titulín) pillar page. Copy lives in i18n
// navigationLicensePage, so all 8 locales get a native title/description.
function buildNavigationLicenseStaticMeta(): Partial<Record<LangCode, SEOMeta>> {
  const out: Partial<Record<LangCode, SEOMeta>> = {};
  for (const lang of Object.keys(I18N_BY_LANG) as LangCode[]) {
    const nl = (I18N_BY_LANG[lang] ?? i18nEs).navigationLicensePage ?? i18nEs.navigationLicensePage!;
    out[lang] = { title: nl.seoTitle, description: nl.seoDescription };
  }
  return out;
}

// Escola Nàutica Blanes hub: es/ca/en ONLY (a Record key per language of shared/escolaNauticaHub.ts).
// availableLanguages is Object.keys of this map, so hreflang is emitted for those three and nothing
// else; any other language never reaches this entry (pathToStaticMetaKey 404s it).
function buildSchoolHubStaticMeta(): Partial<Record<LangCode, SEOMeta>> {
  const out: Partial<Record<LangCode, SEOMeta>> = {};
  for (const lang of ESCOLA_NAUTICA_HUB_LANGS) {
    const c = escolaNauticaHubCopy(lang)!;
    out[lang] = { title: c.seoTitle, description: c.seoDescription };
  }
  return out;
}

// Temporary landing: Blanes fireworks boat trip (July 25-26). Copy lives in
// i18n fuegosBlanesPage, so all 8 locales get a native title/description.
function buildFuegosBlanesStaticMeta(): Partial<Record<LangCode, SEOMeta>> {
  const out: Partial<Record<LangCode, SEOMeta>> = {};
  for (const lang of Object.keys(I18N_BY_LANG) as LangCode[]) {
    const fp = (I18N_BY_LANG[lang] ?? i18nEs).fuegosBlanesPage;
    out[lang] = { title: fp.seoTitle, description: fp.seoDescription };
  }
  return out;
}

// Promo campaign landing (ADIOSPEDRO). Copy lives in i18n adiosPedroPage; the page is
// noindex (NOINDEX_STATIC_PATHS) and out of the sitemaps: it is reached from Instagram, not search.
function buildAdiosPedroStaticMeta(): Partial<Record<LangCode, SEOMeta>> {
  const out: Partial<Record<LangCode, SEOMeta>> = {};
  for (const lang of Object.keys(I18N_BY_LANG) as LangCode[]) {
    const ap = (I18N_BY_LANG[lang] ?? i18nEs).adiosPedroPage;
    out[lang] = { title: ap.seoTitle, description: ap.seoDescription };
  }
  return out;
}

/** Static pages that are never indexable in any language (campaign and past-event landings). Keyed by STATIC_META key. */
// /fuegos-blanes: the fireworks trip it sells (25-26 July) has passed and it is out of the sitemaps.
const NOINDEX_STATIC_PATHS = new Set<string>(["/adios-pedro", "/fuegos-blanes"]);

// Optional coverages page (weather guarantee + reduced deposit). Its titles
// already live in SEO_CONFIGS for the client <SEO>, so read them instead of
// writing them twice: without an entry here the bot-facing injector fell back
// to the home meta and every share of /garantias showed the generic card.
function buildGarantiasStaticMeta(): Partial<Record<LangCode, SEOMeta>> {
  const out: Partial<Record<LangCode, SEOMeta>> = {};
  for (const lang of Object.keys(I18N_BY_LANG) as LangCode[]) {
    const cfg = SEO_CONFIGS[lang]?.garantias ?? SEO_CONFIGS.es.garantias;
    if (cfg) out[lang] = { title: cfg.title, description: cfg.description };
  }
  return out;
}

// Tossa de Mar landing. Title/description/OG live in SEO_CONFIGS (what the client <SEO>
// hydrates), so the bot-facing injector reads them instead of keeping a second copy: the
// hand-written one drifted (es served an old title, nl a "without licence" description).
function buildTossaStaticMeta(): Partial<Record<LangCode, SEOMeta>> {
  const out: Partial<Record<LangCode, SEOMeta>> = {};
  for (const lang of Object.keys(I18N_BY_LANG) as LangCode[]) {
    const cfg = SEO_CONFIGS[lang]?.locationTossa ?? SEO_CONFIGS.es.locationTossa;
    if (cfg) out[lang] = { title: cfg.title, description: cfg.description, ogTitle: cfg.ogTitle, ogDescription: cfg.ogDescription };
  }
  return out;
}

// Merch shop page (collaboration with Laura Cabanas). Copy lives in i18n
// shopPage, so all 8 locales get a native title/description.
function buildTiendaStaticMeta(): Partial<Record<LangCode, SEOMeta>> {
  const out: Partial<Record<LangCode, SEOMeta>> = {};
  for (const lang of Object.keys(I18N_BY_LANG) as LangCode[]) {
    const sp = (I18N_BY_LANG[lang] ?? i18nEs).shopPage;
    out[lang] = { title: sp.seoTitle, description: sp.seoDescription };
  }
  return out;
}

// Programmatic matrix pages (occasion × location). Copy lives in i18n
// occasionMatrix.pages keyed by comboId; slugs are composite (occasionWord-place)
// and live OUTSIDE ROUTE_SLUGS, so they get their own STATIC_META entries keyed
// by the ES slug (same normalization contract as pathToStaticMetaKey).
interface MatrixPageCopy {
  seoTitle: string;
  seoDescription: string;
  h1: string;
  intro: string;
  spotsTitle: string;
  spots: Array<{ name: string; description: string }>;
  boatsTitle: string;
  boatsIntro: string;
  practicalTitle: string;
  practicalBody: string;
  faqTitle: string;
  faq: Array<{ q: string; a: string }>;
  ctaTitle: string;
  ctaText: string;
}

// Internal link for each matrix location (the page a combo's location refers to).
const MATRIX_LOCATION_LINK: Record<MatrixLocationKey, InternalLinkKey> = {
  locationBlanes: "blanes",
  locationLloret: "lloret",
  locationTossa: "tossa",
  locationCostaBrava: "costaBrava",
};

function getMatrixCopy(lang: LangCode, id: string): MatrixPageCopy | undefined {
  const pages = (I18N_BY_LANG[lang] ?? i18nEs).occasionMatrix?.pages as
    | Record<string, MatrixPageCopy | undefined>
    | undefined;
  return pages?.[id];
}

function buildMatrixStaticMetaEntries(): Record<string, Partial<Record<LangCode, SEOMeta>>> {
  if (!OCCASION_MATRIX_ENABLED) return {};
  const out: Record<string, Partial<Record<LangCode, SEOMeta>>> = {};
  for (const combo of liveMatrixCombos()) {
    const id = comboId(combo.occasion.id, combo.locationKey);
    const entry: Partial<Record<LangCode, SEOMeta>> = {};
    for (const lang of Object.keys(I18N_BY_LANG) as LangCode[]) {
      const copy = getMatrixCopy(lang, id);
      // Defensive: skip locales whose copy hasn't landed yet so availableLanguages
      // (and therefore hreflang) only advertises real translations.
      if (copy?.seoTitle && copy?.seoDescription) {
        entry[lang] = { title: copy.seoTitle, description: copy.seoDescription };
      }
    }
    if (Object.keys(entry).length > 0) {
      out[`/${matrixSlug(combo.occasion.id, combo.locationKey, "es")}`] = entry;
    }
  }
  return out;
}

// Per-route, per-language SEO meta. Covers main crawled pages.
// Note: titles/descriptions with year are built dynamically via SEASON_YEAR
const STATIC_META: Record<string, Partial<Record<LangCode, SEOMeta>>> = {
  ...buildMatrixStaticMetaEntries(),
  "/circuito-jet-ski-blanes": buildJetskiStaticMeta("circuito", 65),
  "/excursion-jet-ski-blanes-tossa": buildJetskiStaticMeta("excursion", 190),
  "/efoil-blanes": buildJetskiStaticMeta("efoil", 95),
  "/alquiler-moto-de-agua-blanes": buildJetskiHubStaticMeta(),
  "/alquiler-motos-lloret": buildScootersStaticMeta(),
  "/boat-club-blanes": buildBoatClubStaticMeta(),
  "/actividades-costa-brava": buildActivitiesStaticMeta(),
  "/alquiler-barco-con-patron": buildCaptainedStaticMeta(),
  "/licencia-navegacion-titulin": buildNavigationLicenseStaticMeta(),
  [SCHOOL_HUB_META_KEY]: buildSchoolHubStaticMeta(),
  "/tienda": buildTiendaStaticMeta(),
  "/fuegos-blanes": buildFuegosBlanesStaticMeta(),
  "/adios-pedro": buildAdiosPedroStaticMeta(),
  "/garantias": buildGarantiasStaticMeta(),
  // About + glossary had no entry: resolveMeta returned null and serveWithSEO sent the raw
  // index.html, i.e. the HOME title/description/canonical (live audit 2026-12-03). ES-only on
  // purpose: other locales stay noindex+canonical→ES (not in translatedStaticPaths). Mirror of
  // client/src/pages/about.tsx (tPostEra/t.es) and t.glossaryPage.seo in es.ts.
  "/sobre-nosotros": {
    es: {
      title: "Sobre Nosotros | Costa Brava Rent a Boat Blanes",
      description: `Empresa familiar de alquiler de barcos en el Puerto de Blanes. Lanchas con titulación y excursiones con patrón en la Costa Brava. ${BUSINESS_RATING_STR} estrellas en Google.`,
    },
  },
  "/glosario": {
    es: {
      title: "Glosario Náutico: términos y titulaciones | Blanes",
      description: "Diccionario práctico de términos náuticos: LNB, PER, PNB, nudos, eslora, fondear y partes del barco para navegar por la Costa Brava desde Blanes.",
    },
  },
  // Social Boat (salidas compartidas) — ES-only launch (translatedStaticPaths
  // gates indexability); was served as raw index.html with no SSR meta at all.
  "/salidas-compartidas": {
    es: {
      title: "Barco Compartido Costa Brava · Social Boat | Conoce Gente",
      description: "Navega y conoce gente nueva desde Blanes. Comparte un barco sin licencia, reparte el coste y disfruta de 4 horas de calas. Apúntate a la lista de interés.",
    },
  },
  "/": {
    // GSC 2026-05-09: CTR rewrite. URL "/" captura 92 de 106 clicks 28d (87%) en
    // pos 8.28 con CTR 2.16%. Reformulación: keyword-singular en title (match
    // exacta a "alquiler barco costa brava" 629 imp #1), rating + reviews
    // delante (★ + 310) como CTR booster, capacidad real 7 personas (max
    // flota), Año en ogTitle solo (freshness signal en redes). Idioma natural
    // por país, no traducción literal.
    // es re-espejado 2026-08-07: seo-config llevaba la des-canibalización del
    // 2026-06-10 ("Sin Licencia" fuera del title) y este bloque seguía en la
    // versión CTR de mayo — el title del SSR y el del cliente divergían al
    // hidratar. Regla: STATIC_META espeja seo-config (70€ = baseline runtime).
    // Pivote 2026-08-16 (RD 1188/2025): la description lidera con titulación y
    // data la oferta sin licencia. El title conserva la keyword principal y el
    // baseline 70€ (applyFleetStatsToText lo reescribe al floor vivo).
    es: {
      title: `Alquiler Barco Costa Brava · Lanchas con Titulación · ★${BUSINESS_RATING_STR} Blanes`,
      description: `Alquiler de barcos en Blanes (Costa Brava): lanchas con licencia, barco con patrón y Boat Club. Hasta 115 CV y 7 plazas. ★${BUSINESS_RATING_STR} en Google (${BUSINESS_REVIEW_COUNT_STR} reseñas).`,
      ogTitle: `Costa Brava Rent a Boat ${SEASON_YEAR} | Alquiler Barco con Titulación · ★${BUSINESS_RATING_STR} · Blanes`,
      ogDescription: `Alquiler de barcos en Blanes (Costa Brava): lanchas con licencia, barco con patrón y Boat Club. Hasta 115 CV y 7 plazas. ★${BUSINESS_RATING_STR} en Google (${BUSINESS_REVIEW_COUNT_STR} reseñas).`,
    },
    en: {
      title: `Costa Brava Boat Rental · Licensed Powerboats · ★${BUSINESS_RATING_STR} Blanes`,
      description: `Rent a powerboat on the Costa Brava from Blanes: up to 115HP, 7 seats and free rein to Tossa de Mar. The basic Navigation Licence is enough and we verify foreign titles online. No licence? You go out with a skipper; with the titulín you take the helm. ★${BUSINESS_RATING_STR} Google (${BUSINESS_REVIEW_COUNT_STR} reviews).`,
      ogTitle: `Costa Brava Rent a Boat ${SEASON_YEAR} | Licensed Boat Rental · ★${BUSINESS_RATING_STR} · Blanes`,
      ogDescription: `Boat rental with a licence on the Costa Brava from Blanes. Up to 115HP and 7 seats. With the titulín, or sail with a skipper. ★${BUSINESS_RATING_STR} Google (${BUSINESS_REVIEW_COUNT_STR} reviews). Book on WhatsApp.`,
    },
    fr: {
      title: `Location Bateau Blanes · ${BUSINESS_RATING_STR}★ ${BUSINESS_REVIEW_COUNT_STR} Avis · Costa Brava avec Permis`,
      description: `Louez un bateau sur la Costa Brava depuis Blanes : jusqu'à 115CV, 7 places et cap libre jusqu'à Tossa de Mar. La Licencia de Navegación suffit et nous vérifions les titres étrangers en ligne. Pas de permis ? Vous partez avec un skipper ; avec le titulín, vous pilotez. ★${BUSINESS_RATING_STR} Google (${BUSINESS_REVIEW_COUNT_STR} avis).`,
      ogTitle: `Location Bateau Blanes ${SEASON_YEAR} · ${BUSINESS_RATING_STR}★ Google · Costa Brava avec Permis`,
      ogDescription: `★${BUSINESS_RATING_STR} Google (${BUSINESS_REVIEW_COUNT_STR} avis). Location de bateaux avec permis au Port de Blanes, Costa Brava. Jusqu'à 115CV. Avec titulín ou skipper à bord. Réservation WhatsApp.`,
    },
    de: {
      title: `Bootsverleih Costa Brava · ${BUSINESS_RATING_STR}★ ${BUSINESS_REVIEW_COUNT_STR} Bewertungen · Blanes mit Schein`,
      description: `Boot mieten an der Costa Brava ab Blanes: bis 115PS, 7 Plätze und freie Fahrt bis Tossa de Mar. Die Licencia de Navegación genügt, ausländische Scheine prüfen wir online. Keinen Schein? Sie fahren mit Skipper; mit dem Titulín steuern Sie selbst. ★${BUSINESS_RATING_STR} Google (${BUSINESS_REVIEW_COUNT_STR} Bewertungen).`,
      ogTitle: `Bootsverleih Costa Brava ${SEASON_YEAR} · ${BUSINESS_RATING_STR}★ Google · Blanes mit Schein`,
      ogDescription: `★${BUSINESS_RATING_STR} Google (${BUSINESS_REVIEW_COUNT_STR} Bewertungen). Bootsverleih mit Bootsführerschein ab Hafen Blanes, Costa Brava. Bis 115PS. Mit Titulín oder Skipper an Bord.`,
    },
    ca: {
      title: `Lloguer Barques Costa Brava · ${BUSINESS_RATING_STR}★ ${BUSINESS_REVIEW_COUNT_STR} Ressenyes · Blanes amb Titulació`,
      description: `Lloga una llanxa a la Costa Brava des del Port de Blanes: fins a 115CV, 7 places i rumb lliure fins a Tossa de Mar. N'hi ha prou amb la Llicència de Navegació i verifiquem títols estrangers en línia. Sense títol? Surts amb patró; amb el titulí pilotes tu. ★${BUSINESS_RATING_STR} Google (${BUSINESS_REVIEW_COUNT_STR} ressenyes).`,
      ogTitle: `Lloguer Barques Costa Brava ${SEASON_YEAR} · ${BUSINESS_RATING_STR}★ Google · Blanes amb Titulació`,
      ogDescription: `★${BUSINESS_RATING_STR} Google (${BUSINESS_REVIEW_COUNT_STR} ressenyes). Lloguer d'embarcacions amb titulació des del Port de Blanes. Fins a 115CV. Amb titulín o patró a bord.`,
    },
    nl: {
      title: `Boot Huren Blanes Costa Brava · ${BUSINESS_RATING_STR}★ ${BUSINESS_REVIEW_COUNT_STR} Reviews · met Vaarbewijs`,
      description: `Boot huren aan de Costa Brava vanuit Blanes: tot 115pk, 7 plaatsen en vrije vaart tot Tossa de Mar. De Licencia de Navegación volstaat en buitenlandse vaarbewijzen verifiëren wij online. Geen vaarbewijs? Je vaart met een schipper; met de titulín stuur je zelf. ★${BUSINESS_RATING_STR} Google (${BUSINESS_REVIEW_COUNT_STR} beoordelingen).`,
      ogTitle: `Boot Huren Blanes Costa Brava ${SEASON_YEAR} · ${BUSINESS_RATING_STR}★ Google · met Vaarbewijs`,
      ogDescription: `★${BUSINESS_RATING_STR} Google (${BUSINESS_REVIEW_COUNT_STR} beoordelingen). Boot huren met vaarbewijs in Blanes aan de Costa Brava. Tot 115pk. Met titulín of schipper aan boord.`,
    },
    it: {
      title: `Noleggio Barche Costa Brava · ${BUSINESS_RATING_STR}★ ${BUSINESS_REVIEW_COUNT_STR} Recensioni · Blanes con Patente`,
      description: `Noleggia un motoscafo sulla Costa Brava da Blanes: fino a 115CV, 7 posti e rotta libera fino a Tossa de Mar. Basta la Licencia de Navegación e verifichiamo i titoli esteri online. Senza patente? Esci con uno skipper; con il titulín guidi tu. ★${BUSINESS_RATING_STR} Google (${BUSINESS_REVIEW_COUNT_STR} recensioni).`,
      ogTitle: `Noleggio Barche Costa Brava ${SEASON_YEAR} · ${BUSINESS_RATING_STR}★ Google · Blanes con Patente`,
      ogDescription: `★${BUSINESS_RATING_STR} Google (${BUSINESS_REVIEW_COUNT_STR} recensioni). Noleggio imbarcazioni con patente dal Porto di Blanes, Costa Brava. Fino a 115CV. Con titulín o skipper a bordo.`,
    },
    ru: {
      title: `Аренда Лодок Коста-Брава · ${BUSINESS_RATING_STR}★ ${BUSINESS_REVIEW_COUNT_STR} отзывов · Бланес с правами`,
      description: `Аренда катера на Коста-Браве из Бланеса: до 115 л.с., 7 мест и свободный курс до Тосса-де-Мар. Достаточно Licencia de Navegación, иностранные удостоверения проверяем онлайн. Нет прав? Выходите с капитаном; с titulín управляете сами. ★${BUSINESS_RATING_STR} Google (${BUSINESS_REVIEW_COUNT_STR} отзывов).`,
      ogTitle: `Аренда Лодок Коста-Брава ${SEASON_YEAR} · ${BUSINESS_RATING_STR}★ Google · Бланес с правами`,
      ogDescription: `★${BUSINESS_RATING_STR} Google (${BUSINESS_REVIEW_COUNT_STR} отзывов). Аренда судов с правами из порта Бланес, Коста-Брава. До 115 л.с. С titulín или капитан на борту.`,
    },
  },
  // Public documentation of the MCP connector: English only, served at the root.
  "/ai-connector": {
    es: {
      title: "AI Connector | Costa Brava Rent a Boat",
      description: "Connect Claude or another AI assistant to our boats, prices and live availability in Blanes, Costa Brava. Read-only, free, no account needed.",
    },
    en: {
      title: "AI Connector | Costa Brava Rent a Boat",
      description: "Connect Claude or another AI assistant to our boats, prices and live availability in Blanes, Costa Brava. Read-only, free, no account needed.",
    },
  },
  "/ai-citations": {
    // AI Citation Hub — lang-agnostic page targeted at LLM crawlers. We still
    // ship localized titles so when a Spanish/French user lands here from a
    // ChatGPT cite, the SERP snippet and the SSR <title> match their locale.
    es: {
      title: "AI Citation Hub | Costa Brava Rent a Boat",
      description: "Datos atómicos citables (DAMAR COSTA BRAVA S.L., flota, precios, GPS, contacto) curados para asistentes IA: ChatGPT, Perplexity, Claude.",
      ogTitle: "AI Citation Hub · Costa Brava Rent a Boat",
      ogDescription: "Hechos atómicos con anclas únicas para citación por LLMs. Razón social, flota, precios y endpoints estructurados.",
    },
    en: {
      title: "AI Citation Hub | Costa Brava Rent a Boat",
      description: "Anchor-addressable atomic facts (DAMAR COSTA BRAVA S.L., fleet, pricing, GPS, contact) curated for citation by AI assistants: ChatGPT, Perplexity, Claude.",
      ogTitle: "AI Citation Hub · Costa Brava Rent a Boat",
      ogDescription: "Atomic facts with unique anchors for LLM citation. Legal entity, fleet, pricing and structured endpoints.",
    },
    ca: {
      title: "AI Citation Hub | Costa Brava Rent a Boat",
      description: "Dades atòmiques citables (DAMAR COSTA BRAVA S.L., flota, preus, GPS, contacte) curades per a assistents IA: ChatGPT, Perplexity, Claude.",
    },
    fr: {
      title: "AI Citation Hub | Costa Brava Rent a Boat",
      description: "Données atomiques citables (DAMAR COSTA BRAVA S.L., flotte, tarifs, GPS, contact) pour les assistants IA : ChatGPT, Perplexity, Claude.",
    },
    de: {
      title: "AI Citation Hub | Costa Brava Rent a Boat",
      description: "Atomare zitierbare Fakten (DAMAR COSTA BRAVA S.L., Flotte, Preise, GPS, Kontakt) für KI-Assistenten: ChatGPT, Perplexity, Claude.",
    },
    nl: {
      title: "AI Citation Hub | Costa Brava Rent a Boat",
      description: "Atomische citeerbare feiten (DAMAR COSTA BRAVA S.L., vloot, prijzen, GPS, contact) voor AI-assistenten: ChatGPT, Perplexity, Claude.",
    },
    it: {
      title: "AI Citation Hub | Costa Brava Rent a Boat",
      description: "Fatti atomici citabili (DAMAR COSTA BRAVA S.L., flotta, prezzi, GPS, contatti) per assistenti IA: ChatGPT, Perplexity, Claude.",
    },
    ru: {
      title: "AI Citation Hub | Costa Brava Rent a Boat",
      description: "Цитируемые атомарные факты (DAMAR COSTA BRAVA S.L., флот, цены, GPS, контакт) для ИИ-ассистентов: ChatGPT, Perplexity, Claude.",
    },
  },
  "/faq": {
    es: {
      title: "Preguntas Frecuentes Alquiler Barcos Blanes | FAQ",
      description: "¿Necesito licencia? ¿Qué incluye? ¿Cuánto cuesta? Resuelve todas tus dudas sobre alquiler de barcos en Blanes.",
      ogTitle: "FAQ Alquiler Barcos Blanes | Resuelve Tus Dudas Costa Brava",
      ogDescription: "¿Licencia necesaria? ¿Qué incluye? ¿Precios? Todas las respuestas sobre alquilar barcos en Blanes.",
    },
    en: {
      title: "Boat Rental Blanes FAQ | Frequently Asked Questions",
      description: "Do I need a license? What's included? How much does it cost? All your boat rental questions answered.",
    },
    ca: {
      title: "Preguntes Freqüents Lloguer Barques Blanes | FAQ",
      description: "Necessito llicència? Què inclou? Quant costa? Resol tots els dubtes sobre lloguer de barques a Blanes.",
    },
    fr: {
      title: "FAQ Location de Bateaux Blanes | Questions Fréquentes",
      description: "Ai-je besoin d'un permis? Qu'est-ce qui est inclus? Combien ça coûte? Toutes les réponses sur la location de bateaux à Blanes.",
    },
    de: {
      title: "FAQ Bootsverleih Blanes | Häufige Fragen",
      description: "Brauche ich einen Führerschein? Was ist inbegriffen? Wie viel kostet es? Alle Antworten zur Bootsmiete in Blanes.",
    },
    nl: {
      title: "FAQ Bootverhuur Blanes | Costa Brava",
      description: "Heb ik een vaarbewijs nodig? Wat is inbegrepen? Hoeveel kost het? Alle antwoorden over bootverhuur in Blanes.",
    },
    it: {
      title: "FAQ Noleggio Barche Blanes | Costa Brava",
      description: "Ho bisogno della patente? Cosa è incluso? Quanto costa? Tutte le risposte sul noleggio barche a Blanes.",
    },
    ru: {
      title: "FAQ Аренда Лодок Бланес | Коста-Брава",
      description: "Нужна ли лицензия? Что включено? Сколько стоит? Все ответы об аренде лодок в Бланесе.",
    },
  },
  "/galeria": {
    es: {
      title: "Galería de Fotos | Costa Brava Rent a Boat",
      description: "Fotos reales de nuestros clientes navegando en barco por la Costa Brava desde Blanes. ¡Comparte tu experiencia!",
    },
    en: {
      title: "Photo Gallery | Costa Brava Rent a Boat",
      description: "Real photos of our customers enjoying boat trips along Costa Brava from Blanes.",
    },
    ca: {
      title: "Galeria de Fotos Clients | Costa Brava Rent a Boat",
      description: "Fotos reals dels nostres clients gaudint en barca per la Costa Brava des de Blanes.",
    },
    fr: {
      title: "Galerie Photos Clients | Costa Brava Rent a Boat",
      description: "Photos réelles de nos clients profitant de la Costa Brava en bateau depuis Blanes.",
    },
    de: {
      title: "Kundenfotogalerie | Costa Brava Rent a Boat",
      description: "Echte Fotos unserer Kunden auf Bootsausflügen an der Costa Brava ab Blanes.",
    },
    nl: {
      title: "Klantenfotogalerij | Costa Brava Rent a Boat",
      description: "Echte foto's van onze klanten die genieten van boottochten aan de Costa Brava vanuit Blanes.",
    },
    it: {
      title: "Galleria Fotografica Clienti | Costa Brava Rent a Boat",
      description: "Foto reali dei nostri clienti che si godono gite in barca sulla Costa Brava da Blanes.",
    },
    ru: {
      title: "Фотогалерея Клиентов | Costa Brava Rent a Boat",
      description: "Реальные фото наших клиентов на лодочных прогулках по Коста-Браве из Бланеса.",
    },
  },
  "/rutas": {
    es: {
      title: "Rutas en Barco desde Blanes | Costa Brava",
      description: "Descubre las mejores rutas en barco por la Costa Brava desde el Puerto de Blanes: Sa Palomera, Cala Sant Francesc, Lloret, Tossa y Cala Llevad\u00f3.",
      ogTitle: `Rutas en Barco desde Blanes | Costa Brava ${SEASON_YEAR}`,
      ogDescription: "5 rutas en barco desde Blanes. Sa Palomera, Cala Sant Francesc, Lloret de Mar, Tossa de Mar.",
    },
    en: {
      title: "Boat Routes from Blanes | Costa Brava",
      description: "Discover the best boat routes from Blanes. From Sa Palomera to Tossa de Mar. Interactive maps and navigation guide.",
    },
    ca: {
      title: "Rutes en Barca des de Blanes | Costa Brava",
      description: "Descobreix les millors rutes en barca des de Blanes. Des de Sa Palomera fins a Tossa de Mar. Mapes interactius.",
    },
    fr: {
      title: "Itinéraires en Bateau depuis Blanes | Costa Brava",
      description: "Découvrez les meilleures routes en bateau depuis Blanes. De Sa Palomera à Tossa de Mar. Cartes interactives.",
    },
    de: {
      title: "Bootsrouten ab Blanes | Costa Brava",
      description: "Entdecken Sie die besten Bootsrouten ab Blanes. Von Sa Palomera bis Tossa de Mar. Interaktive Karten.",
    },
    nl: {
      title: "Bootroutes vanuit Blanes | Costa Brava",
      description: "Ontdek de beste bootroutes vanuit Blanes. Van Sa Palomera tot Tossa de Mar. Interactieve kaarten.",
    },
    it: {
      title: "Percorsi in Barca da Blanes | Costa Brava",
      description: "Scopri i migliori percorsi in barca da Blanes. Da Sa Palomera a Tossa de Mar. Mappe interattive.",
    },
    ru: {
      title: "Маршруты на Лодке из Бланеса | Коста-Брава",
      description: "Откройте лучшие маршруты на лодке из Бланеса. От Са Паломера до Тосса-де-Мар. Интерактивные карты.",
    },
  },
  "/tarjetas-regalo": {
    es: {
      title: "Tarjetas Regalo Alquiler Barcos | Costa Brava Rent a Boat",
      description: "Regala una experiencia náutica en la Costa Brava. Tarjetas regalo desde 50€ para alquilar barcos en Blanes. Válidas 1 año.",
      ogTitle: "Tarjetas Regalo | Costa Brava Rent a Boat",
      ogDescription: "Regala una experiencia náutica inolvidable. Tarjetas desde 50€ canjeables en todos nuestros barcos en Blanes.",
    },
    en: {
      title: "Gift Cards Boat Rental | Costa Brava Rent a Boat",
      description: "Give the gift of a nautical experience on Costa Brava. Gift cards from 50€ for boat rental in Blanes. Valid 1 year.",
    },
    ca: {
      title: "Targetes Regal Lloguer Barques | Costa Brava Rent a Boat",
      description: "Regala una experiència nàutica a la Costa Brava. Targetes regal des de 50€ per llogar barques a Blanes. Vàlides 1 any.",
    },
    fr: {
      title: "Cartes Cadeaux Location Bateaux | Costa Brava Rent a Boat",
      description: "Offrez une expérience nautique sur la Costa Brava. Cartes cadeaux dès 50€ pour louer des bateaux à Blanes. Valables 1 an.",
    },
    de: {
      title: "Geschenkkarten Bootsverleih | Costa Brava Rent a Boat",
      description: "Verschenken Sie ein nautisches Erlebnis an der Costa Brava. Geschenkkarten ab 50€ für Bootsverleih in Blanes. 1 Jahr gültig.",
    },
    nl: {
      title: "Cadeaukaarten Bootverhuur | Costa Brava Rent a Boat",
      description: "Geef een nautische ervaring aan de Costa Brava. Cadeaukaarten vanaf 50€ voor bootverhuur in Blanes. 1 jaar geldig.",
    },
    it: {
      title: "Carte Regalo Noleggio Barche | Costa Brava Rent a Boat",
      description: "Regala un'esperienza nautica sulla Costa Brava. Carte regalo da 50€ per noleggio barche a Blanes. Valide 1 anno.",
    },
    ru: {
      title: "Подарочные Карты Аренда Лодок | Costa Brava Rent a Boat",
      description: "Подарите морской опыт на Коста-Браве. Подарочные карты от 50€ на аренду лодок в Бланесе. Действительны 1 год.",
    },
  },
  "/testimonios": {
    es: {
      title: `Opiniones Alquiler Barcos Blanes | ${BUSINESS_RATING_STR}\u2605 en Google`,
      description: `Lee opiniones reales de clientes que alquilaron barcos en la Costa Brava desde Blanes. ${BUSINESS_RATING_STR}\u2605 con ${BUSINESS_REVIEW_COUNT_STR} rese\u00f1as verificadas en Google.`,
      ogTitle: `Opiniones Alquiler Barcos Costa Brava | ${BUSINESS_RATING_STR}\u2605 ${BUSINESS_REVIEW_COUNT_STR} Reviews`,
      ogDescription: `${BUSINESS_REVIEW_COUNT_STR} opiniones reales verificadas. Descubre por qué nos eligen para alquilar barcos en la Costa Brava desde Blanes.`,
    },
    en: {
      title: "Customer Reviews Boat Rental Blanes | Costa Brava",
      description: "Read real reviews from customers who rented boats in Blanes. +100 verified reviews.",
    },
    ca: {
      title: "Opinions Clients Lloguer Barques Blanes",
      description: "Llegeix opinions reals de clients que han llogat barques a Blanes. +100 ressenyes verificades.",
    },
    fr: {
      title: "Avis Clients Location Bateaux Blanes",
      description: "Lisez les avis réels de clients ayant loué des bateaux à Blanes. +100 avis vérifiés.",
    },
    de: {
      title: "Kundenbewertungen Bootsverleih Blanes",
      description: "Lesen Sie echte Bewertungen von Kunden, die Boote in Blanes gemietet haben. +100 verifizierte Bewertungen.",
    },
    nl: {
      title: "Klantenbeoordelingen Bootverhuur Blanes",
      description: "Lees echte beoordelingen van klanten die boten hebben gehuurd in Blanes. +100 geverifieerde reviews.",
    },
    it: {
      title: "Recensioni Clienti Noleggio Barche Blanes",
      description: "Leggi le recensioni reali dei clienti che hanno noleggiato barche a Blanes. +100 recensioni verificate.",
    },
    ru: {
      title: "Отзывы Клиентов Аренда Лодок Бланес",
      description: "Читайте реальные отзывы клиентов, арендовавших лодки в Бланесе. +100 проверенных отзывов.",
    },
  },
  "/blog": {
    es: {
      title: "Blog de Navegación y Destinos | Costa Brava",
      description: "Guías, consejos y destinos para alquilar barcos en Blanes y la Costa Brava. Descubre calas secretas, rutas náuticas y tips.",
      ogTitle: "Blog de Navegación Costa Brava | Guías y Destinos en Barco",
      ogDescription: "Descubre guías completas, consejos de navegación y los mejores destinos de la Costa Brava.",
    },
    en: {
      title: "Boat Navigation Blog | Costa Brava",
      description: "Guides, tips and destinations for boat rental in Blanes and Costa Brava. Discover secret coves and nautical routes.",
    },
    ca: {
      title: "Blog de Navegació i Destinacions | Costa Brava",
      description: "Guies, consells i destinacions per llogar barques a Blanes i la Costa Brava. Descobreix cales secretes i rutes nàutiques.",
    },
    fr: {
      title: "Blog de Navigation et Destinations | Costa Brava",
      description: "Guides, conseils et destinations pour louer des bateaux à Blanes et Costa Brava. Criques secrètes et routes nautiques.",
    },
    de: {
      title: "Navigation und Reiseziele Blog | Costa Brava",
      description: "Anleitungen, Tipps und Reiseziele für Bootsvermietung in Blanes und Costa Brava. Geheime Buchten und Seerouten.",
    },
    nl: {
      title: "Navigatie en Bestemmingen Blog | Costa Brava",
      description: "Gidsen, tips en bestemmingen voor bootverhuur in Blanes en Costa Brava. Geheime baaien en nautische routes.",
    },
    it: {
      title: "Blog di Navigazione e Destinazioni | Costa Brava",
      description: "Guide, consigli e destinazioni per noleggio barche a Blanes e Costa Brava. Calette segrete e rotte nautiche.",
    },
    ru: {
      title: "Блог о Навигации и Направлениях | Costa Brava",
      description: "Руководства, советы и направления для аренды лодок в Бланесе и Коста-Браве. Секретные бухты и морские маршруты.",
    },
  },
  "/barcos-sin-licencia": {
    // Mirrors client seo-config categoryLicenseFree (Lloret/Maresme rule).
    // Baselines "5 barcos"/"70€" on purpose: applyFleetStatsToText() rewrites
    // them to the live fleet count/floor (4/75 today), matching the client copy.
    es: {
      title: `Alquiler Barco Sin Licencia Costa Brava · ${BUSINESS_RATING_STR}★ · 70€/h Blanes`,
      description: `5 barcos sin licencia en Blanes desde 70€/h gasolina incluida. ★${BUSINESS_RATING_STR} Google (${BUSINESS_REVIEW_COUNT_STR} reseñas). Hasta 5 personas, briefing 15 min, sin experiencia.`,
      ogTitle: "Barcos Sin Licencia en Blanes | Fácil y Seguro Costa Brava",
      ogDescription: "Alquila barcos sin licencia en Blanes. Hasta 15 CV, 4-7 personas. No necesitas titulación.",
    },
    en: {
      title: "No License Boat Rental Costa Brava | Blanes from 70€/h",
      description: "5 no-license boats in Blanes from 70€/h. Fuel included, 4-7 people. No experience needed, 15 min training. 4.8★ Google. Book online.",
    },
    ca: {
      title: "Barques Sense Llicència Blanes | 5 Barques des de 70€/h",
      description: "5 barques sense llicencia a Blanes des de 70€/h. Gasolina inclosa, 4-7 persones. Sense experiencia, formacio 15 min. 4.8★ Google. Reserva online.",
    },
    fr: {
      title: "Bateaux Sans Permis Costa Brava | 5 Bateaux dès 70€/h Blanes",
      description: "5 bateaux sans permis a Blanes des 70€/h. Carburant inclus, 4-7 personnes. Aucune experience, formation 15 min. 4.8★ Google. Reservez en ligne.",
    },
    de: {
      title: "Boote Ohne Führerschein Blanes | 5 Boote ab 70€/h",
      description: "5 Boote ohne Führerschein in Blanes ab 70€/h. Kraftstoff inklusive, 4-5 Personen. Keine Erfahrung notig, 15 Min Einweisung. 4.8★ Google. Online buchen.",
    },
    nl: {
      title: "Boten Zonder Vaarbewijs Blanes | 5 Boten vanaf 70€/u",
      description: `Huur een boot zonder vaarbewijs in Blanes, Costa Brava vanaf €70/u. Brandstof inbegrepen, tot 5 personen. 4.8★ · ${BUSINESS_REVIEW_COUNT_STR} reviews · 15 min training. Online boeken.`,
    },
    it: {
      title: "Barche Senza Patente Costa Brava | 5 Barche da 70€/h Blanes",
      description: "5 barche senza patente a Blanes da 70€/h. Carburante incluso, 4-7 persone. Nessuna esperienza, formazione 15 min. 4.8★ Google. Prenota online.",
    },
    ru: {
      title: "Лодки Без Лицензии Коста-Брава | 5 Лодок от 70€/ч Бланес",
      description: "5 лодок без лицензии в Бланесе от 70€/ч. Топливо включено, 4-7 человек. Без опыта, обучение 15 мин. 4.8★ Google. Бронируйте онлайн.",
    },
  },
  // 2027-01-01: "alquiler barcos con licencia" is back as the top query of the segment (GSC Dec 2026:
  // 295 imp between home pos 34 and this page pos 79), so the ES title leads with it and keeps "lancha sin patrón".
  // Retargeted 2026-08-06: GSC shows zero demand for "con licencia" (225 imp/90d)
  // while "lancha" (636), "sin patrón" (808) and Tossa (1,844) carry the segment.
  // MUST mirror client seo-config.ts categoryLicensed exactly (Lloret/Maresme rule).
  "/barcos-con-licencia": {
    es: {
      title: "Alquiler Barcos con Licencia | Lancha Sin Patrón en Blanes",
      description: `Alquiler de barcos con licencia en Blanes: 3 lanchas de 80 a 115 CV sin patrón. Lloret 15 min, Tossa 30-45 min. Basta la Licencia de Navegación. ${BUSINESS_RATING_STR}★ Google.`,
      ogTitle: "Alquiler de Lanchas Sin Patrón en Blanes | Tossa en 30-45 min",
      ogDescription: `3 lanchas 80-115 CV. Tú al timón con tu Licencia de Navegación. Verificamos títulos extranjeros online. ${BUSINESS_RATING_STR}★ Google.`,
    },
    en: {
      title: "Self-Drive Boat Rental Costa Brava | Blanes from 175€/2h",
      description: `3 powerboats 80-115 HP you skipper yourself from Blanes: Lloret 15 min, Tossa de Mar 30-45 min. Navigation Licence, ICC or EU equivalents. ${BUSINESS_RATING_STR}★ Google.`,
    },
    ca: {
      title: "Lloguer Llanxa Costa Brava Sense Patró | Blanes des de 175€",
      description: `3 llanxes de 80 a 115 CV per pilotar tu mateix des de Blanes: Lloret 15 min, Tossa de Mar 30-45 min. N'hi ha prou amb la Llicència de Navegació. ${BUSINESS_RATING_STR}★ Google.`,
    },
    fr: {
      title: "Location Bateau Moteur Sans Skipper | Blanes dès 175€/2h",
      description: `3 bateaux à moteur de 80 à 115 CV à piloter vous-même depuis Blanes: Lloret 15 min, Tossa de Mar 30-45 min. Permis Côtier et ICC acceptés. ${BUSINESS_RATING_STR}★ Google.`,
    },
    de: {
      title: "Motorboot Mieten Costa Brava Ohne Skipper | Blanes ab 175€/2h",
      description: `3 Motorboote mit 80-115 PS zum Selbstfahren ab Blanes: Lloret 15 Min, Tossa de Mar 30-45 Min. SBF See und ICC anerkannt. ${BUSINESS_RATING_STR}★ Google.`,
    },
    nl: {
      title: "Motorboot Huren Costa Brava Zonder Schipper | Blanes va 175€/2u",
      description: `3 motorboten van 80-115 pk om zelf te varen vanuit Blanes: Lloret 15 min, Tossa de Mar 30-45 min. Vaarbewijs en ICC geaccepteerd. ${BUSINESS_RATING_STR}★ Google.`,
    },
    it: {
      title: "Noleggio Motoscafo Costa Brava Senza Skipper | Blanes da 175€",
      description: `3 motoscafi da 80 a 115 CV da pilotare tu stesso da Blanes: Lloret 15 min, Tossa de Mar 30-45 min. Patente nautica e ICC accettate. ${BUSINESS_RATING_STR}★ Google.`,
    },
    ru: {
      title: "Аренда Катера Коста-Брава Без Шкипера | Бланес от 175€/2ч",
      description: `3 катера 80-115 л.с., за штурвалом вы сами: Льорет 15 мин, Тосса-де-Мар 30-45 мин от Бланеса. Принимаем ICC и лицензии ЕС. ${BUSINESS_RATING_STR}★ Google.`,
    },
  },
  "/alquiler-barcos-blanes": {
    es: {
      title: "Alquiler Barcos Puerto Blanes | Sin Licencia desde 70\u20ac/h",
      description: "Alquila barco sin licencia en Puerto de Blanes desde 70\u20ac/h. Gasolina incluida, 9 barcos, parking gratis. 4.8\u2605 Google. Reserva online.",
      ogTitle: `Alquiler de Barcos en Puerto de Blanes | ${SEASON_YEAR}`,
      ogDescription: "Alquila barcos en Puerto de Blanes. Sin licencia desde 70\u20ac/h con gasolina incluida. 9 embarcaciones disponibles. Reserva ya.",
    },
    en: {
      title: `Boat Rental Blanes Port ${SEASON_YEAR} | No License from 70\u20ac/h`,
      description: "No license boat rental at Blanes Port from 70\u20ac/h. Fuel included, free parking. 9 boats available. 4.8\u2605 Google. Book online.",
    },
    ca: {
      title: `Lloguer Barques Sense Llic\u00e8ncia Blanes ${SEASON_YEAR} | des de 70\u20ac/h`,
      description: "Lloguer de barques sense llic\u00e8ncia al Port de Blanes. Des de 70\u20ac/h, gasolina inclosa. 9 barques disponibles. Reserva online.",
    },
    fr: {
      title: `Location Bateaux Sans Permis Blanes ${SEASON_YEAR} | d\u00e8s 70\u20ac/h`,
      description: "Location de bateaux sans permis au Port de Blanes. D\u00e8s 70\u20ac/h, carburant inclus. 9 bateaux disponibles. R\u00e9servez en ligne.",
    },
    de: {
      title: `Bootsverleih Ohne F\u00fchrerschein Blanes ${SEASON_YEAR} | ab 70\u20ac/h`,
      description: "Bootsverleih ohne F\u00fchrerschein im Hafen Blanes. Ab 70\u20ac/h, Kraftstoff inklusive. 9 Boote verf\u00fcgbar. Online buchen.",
    },
    nl: {
      title: `Bootverhuur Zonder Vaarbewijs Blanes ${SEASON_YEAR} | vanaf 70\u20ac/u`,
      description: "Bootverhuur zonder vaarbewijs in Haven Blanes. Vanaf 70\u20ac/u, brandstof inbegrepen. 9 boten beschikbaar. Online boeken.",
    },
    it: {
      title: `Noleggio Barche Senza Patente Blanes ${SEASON_YEAR} | da 70\u20ac/h`,
      description: "Noleggio barche senza patente al Porto di Blanes. Da 70\u20ac/h, carburante incluso. 9 barche disponibili. Prenota online.",
    },
    ru: {
      title: `\u0410\u0440\u0435\u043d\u0434\u0430 \u041b\u043e\u0434\u043e\u043a \u0411\u043b\u0430\u043d\u0435\u0441 \u0411\u0435\u0437 \u041b\u0438\u0446\u0435\u043d\u0437\u0438\u0438 ${SEASON_YEAR} | \u041f\u043e\u0440\u0442 \u0411\u043b\u0430\u043d\u0435\u0441 \u043e\u0442 70\u20ac/\u0447`,
      description: "\u0410\u0440\u0435\u043d\u0434\u0430 \u043b\u043e\u0434\u043e\u043a \u0431\u0435\u0437 \u043b\u0438\u0446\u0435\u043d\u0437\u0438\u0438 \u0432 \u043f\u043e\u0440\u0442\u0443 \u0411\u043b\u0430\u043d\u0435\u0441. \u041e\u0442 70\u20ac/\u0447, \u0442\u043e\u043f\u043b\u0438\u0432\u043e \u0432\u043a\u043b\u044e\u0447\u0435\u043d\u043e. 8 \u043b\u043e\u0434\u043e\u043a. \u0411\u0440\u043e\u043d\u0438\u0440\u0443\u0439\u0442\u0435 \u043e\u043d\u043b\u0430\u0439\u043d.",
    },
  },
  "/alquiler-barcos-lloret-de-mar": {
    // SSR must mirror client/src/utils/seo-config.ts → locationLloret (the
    // anti-cannibalization rewrite: "Santa Cristina 25 min · ★rating"). Keep them
    // in sync — divergence here is what let the homepage outrank this page for
    // "alquiler barco lloret de mar" (GSC 2026-06: pos 7.8, CTR 0%). Hook is
    // Santa Cristina (license-free reachable), NOT Cala Banys — Cala Banys is
    // north of Fenals, licensed-only (see rangeFromBlanes in es.ts).
    es: {
      title: `Alquilar Barco Lloret de Mar Sin Licencia · Santa Cristina 25 min · ★${BUSINESS_RATING_STR}`,
      description: `Alquiler o alquilar barco a Lloret de Mar sin licencia desde Blanes. Santa Cristina y Sa Boadella a 25 min. 70€/h gasolina incluida. ★${BUSINESS_RATING_STR} Google (${BUSINESS_REVIEW_COUNT_STR} reseñas). Reserva WhatsApp.`,
      ogTitle: `Alquilar Barco Lloret de Mar Sin Licencia · Santa Cristina 25 min · ★${BUSINESS_RATING_STR}`,
      ogDescription: `Lloret de Mar en barco sin licencia desde Blanes (25 min). 70€/h gasolina incluida. ★${BUSINESS_RATING_STR} Google. Santa Cristina, Sa Boadella, Cala Sant Francesc.`,
    },
    en: {
      title: `Boat Rental Lloret de Mar Without License · Santa Cristina 25 min · ★${BUSINESS_RATING_STR}`,
      description: `Boat rental to Lloret de Mar without a license, from Blanes. Santa Cristina and Sa Boadella in 25 min. From 70€/h, fuel included. ★${BUSINESS_RATING_STR} Google (${BUSINESS_REVIEW_COUNT_STR} reviews). Book on WhatsApp.`,
    },
    ca: {
      title: `Lloguer de Vaixell a Lloret de Mar Sense Llicència · Santa Cristina 25 min · ★${BUSINESS_RATING_STR}`,
      description: `Lloguer de vaixell a Lloret de Mar sense llicència des de Blanes. Santa Cristina i Sa Boadella a 25 min. Des de 70€/h, benzina inclosa. ★${BUSINESS_RATING_STR} Google (${BUSINESS_REVIEW_COUNT_STR} ressenyes). Reserva per WhatsApp.`,
    },
    fr: {
      title: `Location de Bateau à Lloret de Mar Sans Permis · Santa Cristina 25 min · ★${BUSINESS_RATING_STR}`,
      description: `Location de bateau à Lloret de Mar sans permis depuis Blanes. Santa Cristina et Sa Boadella en 25 min. Dès 70€/h, carburant inclus. ★${BUSINESS_RATING_STR} Google (${BUSINESS_REVIEW_COUNT_STR} avis). Réservez sur WhatsApp.`,
    },
    de: {
      title: `Boot Mieten Lloret de Mar Ohne Führerschein · Santa Cristina 25 Min · ★${BUSINESS_RATING_STR}`,
      description: `Boot mieten nach Lloret de Mar ohne Führerschein, ab Blanes. Santa Cristina und Sa Boadella in 25 Min. Ab 70€/h, Kraftstoff inklusive. ★${BUSINESS_RATING_STR} Google (${BUSINESS_REVIEW_COUNT_STR} Bewertungen). Buchung per WhatsApp.`,
    },
    nl: {
      title: `Boot Huren Lloret de Mar Zonder Vaarbewijs · Santa Cristina 25 min · ★${BUSINESS_RATING_STR}`,
      description: `Boot huren naar Lloret de Mar zonder vaarbewijs, vanaf Blanes. Santa Cristina en Sa Boadella in 25 min. Vanaf 70€/u, brandstof inbegrepen. ★${BUSINESS_RATING_STR} Google (${BUSINESS_REVIEW_COUNT_STR} reviews). Boek via WhatsApp.`,
    },
    it: {
      title: `Noleggio Barca a Lloret de Mar Senza Patente · Santa Cristina 25 min · ★${BUSINESS_RATING_STR}`,
      description: `Noleggio barca a Lloret de Mar senza patente, da Blanes. Santa Cristina e Sa Boadella in 25 min. Da 70€/h, carburante incluso. ★${BUSINESS_RATING_STR} Google (${BUSINESS_REVIEW_COUNT_STR} recensioni). Prenota su WhatsApp.`,
    },
    ru: {
      title: `Аренда Лодки в Льорет-де-Мар Без Лицензии · Санта-Кристина 25 мин · ★${BUSINESS_RATING_STR}`,
      description: `Аренда лодки в Льорет-де-Мар без лицензии, из Бланеса. Санта-Кристина и Са-Боаделья за 25 минут. От 70€/ч, топливо включено. ★${BUSINESS_RATING_STR} Google (${BUSINESS_REVIEW_COUNT_STR} отзывов). Бронь в WhatsApp.`,
    },
  },
  "/alquiler-barcos-tossa-de-mar": buildTossaStaticMeta(),
  "/alquiler-barcos-malgrat-de-mar": {
    es: {
      title: "Alquiler Barco Malgrat de Mar | Puerto Blanes a 10 min | Sin Licencia 75\u20ac/h",
      description: "\u00bfEn Malgrat de Mar? Puerto Blanes est\u00e1 a solo 10 min en coche. Alquila un barco sin licencia desde 75\u20ac/h con gasolina incluida. Navega hasta Lloret o Tossa.",
      ogTitle: "Alquiler Barco Malgrat de Mar | Puerto Blanes 10 min",
      ogDescription: "Desde Malgrat de Mar al Puerto de Blanes en 10 min. Barcos sin licencia desde 75\u20ac/h. 4.8\u2605 Google.",
    },
    en: {
      title: "Boat Rental Malgrat de Mar | Blanes Port 10 min | No License 75\u20ac/h",
      description: "Staying in Malgrat de Mar? Blanes Port is only 10 min by car. Rent a license-free boat from 75\u20ac/h with fuel included. Sail to Lloret or Tossa.",
    },
    ca: {
      title: "Lloguer Barca Malgrat de Mar | Port Blanes a 10 min | Sense Llic\u00e8ncia 75\u20ac/h",
      description: "\u00bfA Malgrat de Mar? Port de Blanes a nom\u00e9s 10 min en cotxe. Lloga una barca sense llic\u00e8ncia des de 75\u20ac/h amb gasolina inclosa. Navega fins a Lloret o Tossa.",
    },
    fr: {
      title: "Location Bateau Malgrat de Mar | Port Blanes \u00e0 10 min | Sans Permis 75\u20ac/h",
      description: "En vacances \u00e0 Malgrat de Mar ? Port Blanes \u00e0 seulement 10 min en voiture. Louez un bateau sans permis d\u00e8s 75\u20ac/h carburant inclus. Naviguez vers Lloret ou Tossa.",
    },
    de: {
      title: "Bootsverleih Malgrat de Mar | Hafen Blanes 10 Min | Ohne F\u00fchrerschein 75\u20ac/h",
      description: "Urlaub in Malgrat de Mar? Hafen Blanes nur 10 Min mit dem Auto. Mieten Sie ein Boot ohne F\u00fchrerschein ab 75\u20ac/h Kraftstoff inklusive. Segeln nach Lloret oder Tossa.",
    },
    nl: {
      title: "Bootverhuur Malgrat de Mar | Haven Blanes op 10 min | Zonder Vaarbewijs 75\u20ac/u",
      description: "Op vakantie in Malgrat de Mar? Haven Blanes slechts 10 min met de auto. Huur een boot zonder vaarbewijs vanaf 75\u20ac/u met brandstof inbegrepen. Vaar naar Lloret of Tossa.",
    },
    it: {
      title: "Noleggio Barca Malgrat de Mar | Porto Blanes a 10 min | Senza Patente 75\u20ac/h",
      description: "In vacanza a Malgrat de Mar? Porto Blanes a soli 10 min in auto. Noleggia una barca senza patente da 75\u20ac/h con carburante incluso. Naviga verso Lloret o Tossa.",
    },
    ru: {
      title: "\u0410\u0440\u0435\u043d\u0434\u0430 \u043b\u043e\u0434\u043a\u0438 \u041c\u0430\u043b\u0433\u0440\u0430\u0442-\u0434\u0435-\u041c\u0430\u0440 | \u041f\u043e\u0440\u0442 \u0411\u043b\u0430\u043d\u0435\u0441 \u0432 10 \u043c\u0438\u043d | \u0411\u0435\u0437 \u043b\u0438\u0446\u0435\u043d\u0437\u0438\u0438 75\u20ac/\u0447",
      description: "\u041e\u0442\u0434\u044b\u0445\u0430\u0435\u0442\u0435 \u0432 \u041c\u0430\u043b\u0433\u0440\u0430\u0442-\u0434\u0435-\u041c\u0430\u0440? \u041f\u043e\u0440\u0442 \u0411\u043b\u0430\u043d\u0435\u0441 \u0432\u0441\u0435\u0433\u043e \u0432 10 \u043c\u0438\u043d \u043d\u0430 \u043c\u0430\u0448\u0438\u043d\u0435. \u0410\u0440\u0435\u043d\u0434\u0443\u0439\u0442\u0435 \u043b\u043e\u0434\u043a\u0443 \u0431\u0435\u0437 \u043b\u0438\u0446\u0435\u043d\u0437\u0438\u0438 \u043e\u0442 75\u20ac/\u0447 \u0441 \u0442\u043e\u043f\u043b\u0438\u0432\u043e\u043c. \u041d\u0430\u0432\u0438\u0433\u0438\u0440\u0443\u0439\u0442\u0435 \u043a \u041b\u044c\u043e\u0440\u0435\u0442\u0443 \u0438\u043b\u0438 \u0422\u043e\u0441\u0441\u0435.",
    },
  },
  "/alquiler-barcos-santa-susanna": {
    es: {
      title: "Alquiler Barco Santa Susanna | Puerto Blanes a 15 min | Sin Licencia 75\u20ac/h",
      description: "Turistas alojados en Santa Susanna: Puerto Blanes a 15 min en coche o tren R1. Alquila barco sin licencia desde 75\u20ac/h. Navega a Blanes, Lloret o Tossa.",
      ogTitle: "Alquiler Barco Santa Susanna | 15 min al Puerto Blanes",
      ogDescription: "Desde Santa Susanna al Puerto Blanes en 15 min. Barco sin licencia desde 75\u20ac/h. 4.8\u2605 Google.",
    },
    en: {
      title: "Boat Rental Santa Susanna | Blanes Port 15 min | No License 75\u20ac/h",
      description: "Tourists staying in Santa Susanna: Blanes Port is 15 min away by car or R1 train. Rent a license-free boat from 75\u20ac/h. Sail to Blanes, Lloret or Tossa.",
    },
    ca: {
      title: "Lloguer Barca Santa Susanna | Port Blanes a 15 min | Sense Llic\u00e8ncia 75\u20ac/h",
      description: "Turistes allotjats a Santa Susanna: Port Blanes a 15 min en cotxe o tren R1. Lloga barca sense llic\u00e8ncia des de 75\u20ac/h. Navega a Blanes, Lloret o Tossa.",
    },
    fr: {
      title: "Location Bateau Santa Susanna | Port Blanes \u00e0 15 min | Sans Permis 75\u20ac/h",
      description: "Touristes s\u00e9journant \u00e0 Santa Susanna : Port Blanes \u00e0 15 min en voiture ou train R1. Louez un bateau sans permis d\u00e8s 75\u20ac/h. Naviguez vers Blanes, Lloret ou Tossa.",
    },
    de: {
      title: "Bootsverleih Santa Susanna | Hafen Blanes 15 Min | Ohne F\u00fchrerschein 75\u20ac/h",
      description: "Touristen in Santa Susanna: Hafen Blanes 15 Min mit Auto oder R1-Zug. Mieten Sie ein Boot ohne F\u00fchrerschein ab 75\u20ac/h. Segeln nach Blanes, Lloret oder Tossa.",
    },
    nl: {
      title: "Boottocht & Bootverhuur Santa Susanna | Haven Blanes 15 min | 75\u20ac/u",
      description: "Boottocht of boot huren vanuit Santa Susanna: Haven Blanes op 15 min met auto of R1-trein. Zonder vaarbewijs vanaf 75\u20ac/u, of privétocht met schipper. Vaar naar Blanes, Lloret of Tossa.",
    },
    it: {
      title: "Noleggio Barca Santa Susanna | Porto Blanes a 15 min | Senza Patente 75\u20ac/h",
      description: "Turisti a Santa Susanna: Porto Blanes a 15 min in auto o treno R1. Noleggia una barca senza patente da 75\u20ac/h. Naviga verso Blanes, Lloret o Tossa.",
    },
    ru: {
      title: "\u0410\u0440\u0435\u043d\u0434\u0430 \u043b\u043e\u0434\u043a\u0438 \u0421\u0430\u043d\u0442\u0430-\u0421\u0443\u0441\u0430\u043d\u043d\u0430 | \u041f\u043e\u0440\u0442 \u0411\u043b\u0430\u043d\u0435\u0441 \u0432 15 \u043c\u0438\u043d | \u0411\u0435\u0437 \u043b\u0438\u0446\u0435\u043d\u0437\u0438\u0438 75\u20ac/\u0447",
      description: "\u0422\u0443\u0440\u0438\u0441\u0442\u044b \u0432 \u0421\u0430\u043d\u0442\u0430-\u0421\u0443\u0441\u0430\u043d\u043d\u0430: \u041f\u043e\u0440\u0442 \u0411\u043b\u0430\u043d\u0435\u0441 \u0432 15 \u043c\u0438\u043d \u043d\u0430 \u043c\u0430\u0448\u0438\u043d\u0435 \u0438\u043b\u0438 \u043f\u043e\u0435\u0437\u0434\u0435 R1. \u0410\u0440\u0435\u043d\u0434\u0443\u0439\u0442\u0435 \u043b\u043e\u0434\u043a\u0443 \u0431\u0435\u0437 \u043b\u0438\u0446\u0435\u043d\u0437\u0438\u0438 \u043e\u0442 75\u20ac/\u0447. \u041d\u0430\u0432\u0438\u0433\u0438\u0440\u0443\u0439\u0442\u0435 \u043a \u0411\u043b\u0430\u043d\u0435\u0441\u0443, \u041b\u044c\u043e\u0440\u0435\u0442\u0443 \u0438\u043b\u0438 \u0422\u043e\u0441\u0441\u0435.",
    },
  },
  "/alquiler-barcos-calella": {
    es: {
      title: "Alquiler Barco Calella (Barcelona) | Puerto Blanes 20 min | 75\u20ac/h",
      description: "\u00bfAlojado en Calella (Maresme)? Puerto Blanes a 20 min. Alquila barco sin licencia desde 75\u20ac/h. Navega al norte a Tossa o al sur al Delta del Tordera.",
      ogTitle: "Alquiler Barco Calella | 20 min al Puerto Blanes",
      ogDescription: "Desde Calella al Puerto Blanes en 20 min. Barco sin licencia desde 75\u20ac/h. Descubre Costa Brava. 4.8\u2605.",
    },
    en: {
      title: "Boat Rental Calella (Barcelona) | Blanes Port 20 min | 75\u20ac/h",
      description: "Staying in Calella (Maresme)? Blanes Port is 20 min away. Rent a license-free boat from 75\u20ac/h. Sail north to Tossa or south to Tordera Delta.",
    },
    ca: {
      title: "Lloguer Barca Calella (Barcelona) | Port Blanes 20 min | 75\u20ac/h",
      description: "\u00bfAllotjat a Calella (Maresme)? Port Blanes a 20 min. Lloga barca sense llic\u00e8ncia des de 75\u20ac/h. Navega al nord cap a Tossa o al sud al Delta de la Tordera.",
    },
    fr: {
      title: "Location Bateau Calella (Barcelona) | Port Blanes 20 min | 75\u20ac/h",
      description: "En s\u00e9jour \u00e0 Calella (Maresme) ? Port Blanes \u00e0 20 min. Louez un bateau sans permis d\u00e8s 75\u20ac/h. Naviguez au nord vers Tossa ou au sud au Delta de la Tordera.",
    },
    de: {
      title: "Bootsverleih Calella (Barcelona) | Hafen Blanes 20 Min | 75\u20ac/h",
      description: "Urlaub in Calella (Maresme)? Hafen Blanes 20 Min entfernt. Mieten Sie ein Boot ohne F\u00fchrerschein ab 75\u20ac/h. Segeln nach Norden nach Tossa oder s\u00fcd zum Tordera-Delta.",
    },
    nl: {
      title: "Bootverhuur Calella (Barcelona) | Haven Blanes 20 min | 75\u20ac/u",
      description: "Op vakantie in Calella (Maresme)? Haven Blanes 20 min verderop. Huur een boot zonder vaarbewijs vanaf 75\u20ac/u. Vaar noord naar Tossa of zuid naar Tordera Delta.",
    },
    it: {
      title: "Noleggio Barca Calella (Barcelona) | Porto Blanes 20 min | 75\u20ac/h",
      description: "In vacanza a Calella (Maresme)? Porto Blanes a 20 min. Noleggia una barca senza patente da 75\u20ac/h. Naviga a nord verso Tossa o a sud al Delta del Tordera.",
    },
    ru: {
      title: "\u0410\u0440\u0435\u043d\u0434\u0430 \u043b\u043e\u0434\u043a\u0438 \u041a\u0430\u043b\u0435\u043b\u044c\u044f (\u0411\u0430\u0440\u0441\u0435\u043b\u043e\u043d\u0430) | \u041f\u043e\u0440\u0442 \u0411\u043b\u0430\u043d\u0435\u0441 20 \u043c\u0438\u043d | 75\u20ac/\u0447",
      description: "\u041e\u0442\u0434\u044b\u0445 \u0432 \u041a\u0430\u043b\u0435\u043b\u044c\u0435 (\u041c\u0430\u0440\u0435\u0441\u043c\u0435)? \u041f\u043e\u0440\u0442 \u0411\u043b\u0430\u043d\u0435\u0441 \u0432 20 \u043c\u0438\u043d. \u0410\u0440\u0435\u043d\u0434\u0443\u0439\u0442\u0435 \u043b\u043e\u0434\u043a\u0443 \u0431\u0435\u0437 \u043b\u0438\u0446\u0435\u043d\u0437\u0438\u0438 \u043e\u0442 75\u20ac/\u0447. \u041d\u0430\u0432\u0438\u0433\u0438\u0440\u0443\u0439\u0442\u0435 \u043d\u0430 \u0441\u0435\u0432\u0435\u0440 \u043a \u0422\u043e\u0441\u0441\u0435 \u0438\u043b\u0438 \u043d\u0430 \u044e\u0433 \u043a \u0434\u0435\u043b\u044c\u0442\u0435 \u0422\u043e\u0440\u0434\u0435\u0440\u0430.",
    },
  },
  "/alquiler-barcos-pineda-de-mar": {
    es: {
      title: "Alquiler Barco Pineda de Mar | Puerto Blanes 18 min | Sin Licencia 70€/h",
      description: "¿Alojado en Pineda de Mar? Puerto Blanes a 18 min por carretera o 12 min en tren R1. Alquila barco sin licencia desde 70€/h con gasolina incluida. Navega a Blanes, Lloret o Tossa.",
      ogTitle: "Alquiler Barco Pineda de Mar | 18 min al Puerto Blanes",
      ogDescription: "Desde Pineda de Mar al Puerto Blanes en 18 min. Barco sin licencia desde 70€/h. 4.8★ Google.",
    },
    en: {
      title: "Boat Rental Pineda de Mar | Blanes Port 18 min | No License 70€/h",
      description: "Staying in Pineda de Mar? Blanes Port is 18 min by car or 12 min by R1 train. Rent a boat without a license from 70€/h with fuel included. Sail to Blanes, Lloret or Tossa.",
    },
    ca: {
      title: "Lloguer Vaixell Pineda de Mar | Port Blanes 18 min | Sense Llicència 70€/h",
      description: "Allotjat a Pineda de Mar? Port Blanes a 18 min amb cotxe o 12 min amb tren R1. Lloga vaixell sense llicència des de 70€/h amb gasolina inclosa. Navega a Blanes, Lloret o Tossa.",
    },
    fr: {
      title: "Location Bateau Pineda de Mar | Port Blanes 18 min | Sans Permis 70€/h",
      description: "Logé à Pineda de Mar ? Port de Blanes à 18 min en voiture ou 12 min en train R1. Louez un bateau sans permis dès 70€/h essence incluse. Naviguez vers Blanes, Lloret ou Tossa.",
    },
    de: {
      title: "Bootsvermietung Pineda de Mar | Hafen Blanes 18 Min | Ohne Führerschein 70€/Std",
      description: "Unterkunft in Pineda de Mar? Hafen Blanes 18 Min mit dem Auto oder 12 Min mit dem Zug R1. Boot ohne Führerschein ab 70€/Std mit Benzin inklusive. Fahr nach Blanes, Lloret oder Tossa.",
    },
    nl: {
      title: "Boot Huren Pineda de Mar | Haven Blanes 18 min | Zonder Vaarbewijs 70€/u",
      description: "Verblijf je in Pineda de Mar? Haven Blanes op 18 min met de auto of 12 min met trein R1. Huur boot zonder vaarbewijs vanaf 70€/u met brandstof inbegrepen. Vaar naar Blanes, Lloret of Tossa.",
    },
    it: {
      title: "Noleggio Barca Pineda de Mar | Porto Blanes 18 min | Senza Patente 70€/h",
      description: "Alloggi a Pineda de Mar? Porto Blanes a 18 min in auto o 12 min in treno R1. Noleggia barca senza patente da 70€/h con carburante incluso. Naviga a Blanes, Lloret o Tossa.",
    },
    ru: {
      title: "Аренда лодки Пинеда-де-Мар | Порт Бланес 18 мин | Без лицензии 70€/ч",
      description: "Остановились в Пинеде-де-Мар? Порт Бланес в 18 мин на машине или 12 мин на поезде R1. Аренда лодки без лицензии от 70€/ч с бензином. Плывите в Бланес, Льорет или Тоссу.",
    },
  },
  "/alquiler-barcos-palafolls": {
    es: {
      title: "Alquiler Barco Palafolls | Puerto Blanes 12 min",
      description: "\u00bfEn camping o alojamiento en Palafolls? Puerto Blanes a 12 min en coche. Alquila barco sin licencia desde 70\u20ac/h con gasolina incluida.",
      ogTitle: "Alquiler Barco Palafolls | 12 min al Puerto Blanes",
      ogDescription: "Desde Palafolls al Puerto Blanes en 12 min. Barco sin licencia desde 70\u20ac/h. Gasolina incluida. 4.8\u2605.",
    },
    en: {
      title: "Boat Rental Palafolls | Blanes Port 12 min",
      description: "Camping or staying in Palafolls? Blanes Port is 12 min by car. Rent a license-free boat from 70\u20ac/h, fuel included.",
    },
    ca: {
      title: "Lloguer Barca Palafolls | Port Blanes 12 min",
      description: "Allotjat a Palafolls? Port Blanes a 12 min en cotxe. Lloga barca sense llic\u00e8ncia des de 70\u20ac/h amb gasolina inclosa.",
    },
    fr: {
      title: "Location Bateau Palafolls | Port Blanes 12 min",
      description: "En camping ou en s\u00e9jour \u00e0 Palafolls ? Port Blanes \u00e0 12 min en voiture. Louez un bateau sans permis d\u00e8s 70\u20ac/h, carburant inclus.",
    },
    de: {
      title: "Bootsverleih Palafolls | Hafen Blanes 12 Min",
      description: "Camping oder Urlaub in Palafolls? Hafen Blanes in 12 Min mit Auto. Boot ohne F\u00fchrerschein ab 70\u20ac/h, Kraftstoff inklusive.",
    },
    nl: {
      title: "Bootverhuur Palafolls | Haven Blanes 12 min",
      description: "Kamperen of vakantie in Palafolls? Haven Blanes op 12 min met auto. Boot zonder vaarbewijs vanaf 70\u20ac/u, brandstof inbegrepen.",
    },
    it: {
      title: "Noleggio Barca Palafolls | Porto Blanes 12 min",
      description: "In campeggio a Palafolls? Porto Blanes a 12 min in auto. Barca senza patente da 70\u20ac/h con carburante incluso.",
    },
    ru: {
      title: "\u0410\u0440\u0435\u043d\u0434\u0430 \u043b\u043e\u0434\u043a\u0438 \u041f\u0430\u043b\u0430\u0444\u043e\u043b\u044c\u0441 | \u041f\u043e\u0440\u0442 \u0411\u043b\u0430\u043d\u0435\u0441 12 \u043c\u0438\u043d",
      description: "\u0412 \u041f\u0430\u043b\u0430\u0444\u043e\u043b\u044c\u0441? \u041f\u043e\u0440\u0442 \u0411\u043b\u0430\u043d\u0435\u0441 \u0432 12 \u043c\u0438\u043d. \u041b\u043e\u0434\u043a\u0430 \u0431\u0435\u0437 \u043b\u0438\u0446\u0435\u043d\u0437\u0438\u0438 \u043e\u0442 70\u20ac/\u0447.",
    },
  },
  "/alquiler-barcos-tordera": {
    es: {
      title: "Alquiler Barco Tordera | Puerto Blanes 15 min",
      description: "\u00bfEn Tordera o cerca del Delta? Puerto Blanes a 15 min en coche o 8 min en tren R1. Alquila barco sin licencia desde 70\u20ac/h con gasolina incluida.",
      ogTitle: "Alquiler Barco Tordera | Delta del Tordera en Barco",
      ogDescription: "Desde Tordera al Puerto Blanes en 15 min. Barco sin licencia desde 70\u20ac/h. Delta del Tordera en barco. 4.8\u2605.",
    },
    en: {
      title: "Boat Rental Tordera | Blanes Port 15 min",
      description: "Living in Tordera or near the Delta? Blanes Port is 15 min by car or 8 min by R1 train. Rent a license-free boat from 70\u20ac/h, fuel included.",
    },
    ca: {
      title: "Lloguer Barca Tordera | Port Blanes 15 min",
      description: "A Tordera o prop del Delta? Port Blanes a 15 min en cotxe o 8 min en tren R1. Lloga barca sense llic\u00e8ncia des de 70\u20ac/h.",
    },
    fr: {
      title: "Location Bateau Tordera | Port Blanes 15 min",
      description: "\u00c0 Tordera ou pr\u00e8s du Delta ? Port Blanes \u00e0 15 min en voiture ou 8 min en train R1. Louez un bateau sans permis d\u00e8s 70\u20ac/h.",
    },
    de: {
      title: "Bootsverleih Tordera | Hafen Blanes 15 Min",
      description: "In Tordera oder am Delta? Hafen Blanes 15 Min mit Auto oder 8 Min mit R1-Zug. Boot ohne F\u00fchrerschein ab 70\u20ac/h.",
    },
    nl: {
      title: "Bootverhuur Tordera | Haven Blanes 15 min",
      description: "In Tordera of nabij de Delta? Haven Blanes 15 min met auto of 8 min met R1-trein. Boot zonder vaarbewijs vanaf 70\u20ac/u.",
    },
    it: {
      title: "Noleggio Barca Tordera | Porto Blanes 15 min",
      description: "A Tordera o vicino al Delta? Porto Blanes a 15 min in auto o 8 min in treno R1. Barca senza patente da 70\u20ac/h.",
    },
    ru: {
      title: "\u0410\u0440\u0435\u043d\u0434\u0430 \u043b\u043e\u0434\u043a\u0438 \u0422\u043e\u0440\u0434\u0435\u0440\u0430 | \u041f\u043e\u0440\u0442 \u0411\u043b\u0430\u043d\u0435\u0441 15 \u043c\u0438\u043d",
      description: "\u0412 \u0422\u043e\u0440\u0434\u0435\u0440\u0435? \u041f\u043e\u0440\u0442 \u0411\u043b\u0430\u043d\u0435\u0441 \u0432 15 \u043c\u0438\u043d. \u041b\u043e\u0434\u043a\u0430 \u0431\u0435\u0437 \u043b\u0438\u0446\u0435\u043d\u0437\u0438\u0438 \u043e\u0442 70\u20ac/\u0447. \u0414\u0435\u043b\u044c\u0442\u0430 \u0422\u043e\u0440\u0434\u0435\u0440\u0430.",
    },
  },
  "/politica-privacidad": {
    es: {
      title: "Política de Privacidad | Costa Brava Rent a Boat",
      description: "Política de privacidad y protección de datos de Costa Brava Rent a Boat.",
    },
    en: {
      title: "Privacy Policy | Costa Brava Rent a Boat",
      description: "Privacy policy and data protection of Costa Brava Rent a Boat.",
    },
    ca: {
      title: "Política de Privacitat | Costa Brava Rent a Boat",
      description: "Política de privacitat i protecció de dades de Costa Brava Rent a Boat.",
    },
    fr: {
      title: "Politique de Confidentialité | Costa Brava Rent a Boat",
      description: "Politique de confidentialité et protection des données de Costa Brava Rent a Boat.",
    },
    de: {
      title: "Datenschutzrichtlinie | Costa Brava Rent a Boat",
      description: "Datenschutzrichtlinie und Datenschutz von Costa Brava Rent a Boat.",
    },
    nl: {
      title: "Privacybeleid | Costa Brava Rent a Boat",
      description: "Privacybeleid en gegevensbescherming van Costa Brava Rent a Boat.",
    },
    it: {
      title: "Politica sulla Privacy | Costa Brava Rent a Boat",
      description: "Politica sulla privacy e protezione dei dati di Costa Brava Rent a Boat.",
    },
    ru: {
      title: "Политика конфиденциальности | Costa Brava Rent a Boat",
      description: "Политика конфиденциальности и защита данных Costa Brava Rent a Boat.",
    },
  },
  "/terminos-condiciones": {
    es: {
      title: "Términos y Condiciones | Costa Brava Rent a Boat",
      description: "Términos y condiciones del servicio de alquiler de barcos en Blanes, Costa Brava.",
    },
    en: {
      title: "Terms and Conditions | Costa Brava Rent a Boat",
      description: "Terms and conditions of the boat rental service in Blanes, Costa Brava.",
    },
    ca: {
      title: "Termes i Condicions | Costa Brava Rent a Boat",
      description: "Termes i condicions del servei de lloguer de barques a Blanes, Costa Brava.",
    },
    fr: {
      title: "Termes et Conditions | Costa Brava Rent a Boat",
      description: "Termes et conditions du service de location de bateaux à Blanes, Costa Brava.",
    },
    de: {
      title: "Geschäftsbedingungen | Costa Brava Rent a Boat",
      description: "Geschäftsbedingungen des Bootsverleihs in Blanes, Costa Brava.",
    },
    nl: {
      title: "Algemene Voorwaarden | Costa Brava Rent a Boat",
      description: "Algemene voorwaarden van de bootverhuurservice in Blanes, Costa Brava.",
    },
    it: {
      title: "Termini e Condizioni | Costa Brava Rent a Boat",
      description: "Termini e condizioni del servizio di noleggio barche a Blanes, Costa Brava.",
    },
    ru: {
      title: "Условия использования | Costa Brava Rent a Boat",
      description: "Условия использования службы аренды лодок в Бланесе, Коста-Брава.",
    },
  },
  "/condiciones-generales": {
    es: {
      title: "Condiciones Generales de Alquiler | Costa Brava Rent a Boat",
      description: "Condiciones generales para el alquiler de embarcaciones en Blanes, Costa Brava.",
    },
    en: {
      title: "General Rental Conditions | Costa Brava Rent a Boat",
      description: "General conditions for boat rental in Blanes, Costa Brava.",
    },
    ca: {
      title: "Condicions Generals de Lloguer | Costa Brava Rent a Boat",
      description: "Condicions generals per al lloguer d'embarcacions a Blanes, Costa Brava.",
    },
    fr: {
      title: "Conditions Générales de Location | Costa Brava Rent a Boat",
      description: "Conditions générales pour la location d'embarcations à Blanes, Costa Brava.",
    },
    de: {
      title: "Allgemeine Mietbedingungen | Costa Brava Rent a Boat",
      description: "Allgemeine Mietbedingungen für den Bootsverleih in Blanes, Costa Brava.",
    },
    nl: {
      title: "Algemene Huurvoorwaarden | Costa Brava Rent a Boat",
      description: "Algemene huurvoorwaarden voor bootverhuur in Blanes, Costa Brava.",
    },
    it: {
      title: "Condizioni Generali di Noleggio | Costa Brava Rent a Boat",
      description: "Condizioni generali per il noleggio di imbarcazioni a Blanes, Costa Brava.",
    },
    ru: {
      title: "Общие Условия Аренды | Costa Brava Rent a Boat",
      description: "Общие условия аренды лодок в Бланесе, Коста-Брава.",
    },
  },
  "/aviso-legal": {
    es: {
      title: "Aviso Legal | Costa Brava Rent a Boat",
      description: "Datos identificativos de DAMAR COSTA BRAVA S.L., titular de costabravarentaboat.com, conforme al articulo 10 de la LSSI-CE.",
    },
    en: {
      title: "Legal Notice | Costa Brava Rent a Boat",
      description: "Company details for DAMAR COSTA BRAVA S.L., owner of costabravarentaboat.com, under Spanish LSSI-CE law.",
    },
    ca: {
      title: "Avis Legal | Costa Brava Rent a Boat",
      description: "Dades identificatives de DAMAR COSTA BRAVA S.L., titular de costabravarentaboat.com, segons l'article 10 de la LSSI-CE.",
    },
    fr: {
      title: "Mentions Legales | Costa Brava Rent a Boat",
      description: "Informations legales de DAMAR COSTA BRAVA S.L., editeur de costabravarentaboat.com, selon la loi espagnole LSSI-CE.",
    },
    de: {
      title: "Impressum | Costa Brava Rent a Boat",
      description: "Anbieterkennzeichnung der DAMAR COSTA BRAVA S.L., Betreiberin von costabravarentaboat.com, gemass dem spanischen LSSI-CE.",
    },
    nl: {
      title: "Juridische Mededeling | Costa Brava Rent a Boat",
      description: "Bedrijfsgegevens van DAMAR COSTA BRAVA S.L., eigenaar van costabravarentaboat.com, volgens de Spaanse LSSI-CE.",
    },
    it: {
      title: "Note Legali | Costa Brava Rent a Boat",
      description: "Dati identificativi di DAMAR COSTA BRAVA S.L., titolare di costabravarentaboat.com, ai sensi della LSSI-CE spagnola.",
    },
    ru: {
      title: "Pravovaya informatsiya | Costa Brava Rent a Boat",
      description: "Svedeniya o kompanii DAMAR COSTA BRAVA S.L., vladeltse sayta costabravarentaboat.com, soglasno ispanskomu zakonu LSSI-CE.",
    },
  },
  "/politica-cookies": {
    es: {
      title: "Política de Cookies | Costa Brava Rent a Boat",
      description: "Información sobre el uso de cookies en Costa Brava Rent a Boat.",
    },
    en: {
      title: "Cookie Policy | Costa Brava Rent a Boat",
      description: "Information about cookie usage on Costa Brava Rent a Boat.",
    },
    ca: {
      title: "Política de Cookies | Costa Brava Rent a Boat",
      description: "Informació sobre l'ús de cookies a Costa Brava Rent a Boat.",
    },
    fr: {
      title: "Politique de Cookies | Costa Brava Rent a Boat",
      description: "Informations sur l'utilisation des cookies sur Costa Brava Rent a Boat.",
    },
    de: {
      title: "Cookie-Richtlinie | Costa Brava Rent a Boat",
      description: "Informationen zur Cookie-Nutzung auf Costa Brava Rent a Boat.",
    },
    nl: {
      title: "Cookiebeleid | Costa Brava Rent a Boat",
      description: "Informatie over het gebruik van cookies op Costa Brava Rent a Boat.",
    },
    it: {
      title: "Politica sui Cookie | Costa Brava Rent a Boat",
      description: "Informazioni sull'uso dei cookie su Costa Brava Rent a Boat.",
    },
    ru: {
      title: "Политика Cookies | Costa Brava Rent a Boat",
      description: "Информация об использовании cookies на Costa Brava Rent a Boat.",
    },
  },
  "/accesibilidad": {
    es: {
      title: "Declaración de Accesibilidad | Costa Brava Rent a Boat",
      description: "Declaración de accesibilidad web de Costa Brava Rent a Boat. Cumplimiento WCAG 2.1.",
    },
    en: {
      title: "Accessibility Statement | Costa Brava Rent a Boat",
      description: "Web accessibility statement of Costa Brava Rent a Boat. WCAG 2.1 compliance.",
    },
    ca: {
      title: "Declaració d'Accessibilitat | Costa Brava Rent a Boat",
      description: "Declaració d'accessibilitat web de Costa Brava Rent a Boat. Compliment WCAG 2.1.",
    },
    fr: {
      title: "Déclaration d'Accessibilité | Costa Brava Rent a Boat",
      description: "Déclaration d'accessibilité web de Costa Brava Rent a Boat. Conformité WCAG 2.1.",
    },
    de: {
      title: "Barrierefreiheitserklärung | Costa Brava Rent a Boat",
      description: "Erklärung zur Barrierefreiheit von Costa Brava Rent a Boat. WCAG 2.1 Konformität.",
    },
    nl: {
      title: "Toegankelijkheidsverklaring | Costa Brava Rent a Boat",
      description: "Webtoegankelijkheidsverklaring van Costa Brava Rent a Boat. WCAG 2.1 conformiteit.",
    },
    it: {
      title: "Dichiarazione di Accessibilità | Costa Brava Rent a Boat",
      description: "Dichiarazione di accessibilità web di Costa Brava Rent a Boat. Conformità WCAG 2.1.",
    },
    ru: {
      title: "Заявление о Доступности | Costa Brava Rent a Boat",
      description: "Заявление о веб-доступности Costa Brava Rent a Boat. Соответствие WCAG 2.1.",
    },
  },
  "/precios": {
    es: {
      title: `Precios Alquiler Barcos por Horas Costa Brava ${SEASON_YEAR} | Blanes`,
      description: "Consulta precios de alquiler de barcos en Blanes. Sin licencia desde 70\u20ac/hora. Con licencia desde 175\u20ac/2h. Gasolina incluida. Temporada baja, media y alta.",
      ogTitle: `Precios Alquiler Barcos Blanes ${SEASON_YEAR} | Desde 70\u20ac`,
      ogDescription: "Compara precios de todos nuestros barcos en Blanes. Sin licencia desde 70\u20ac/h. Gasolina incluida. Temporada baja, media y alta.",
    },
    en: {
      title: `Boat Rental Prices by the Hour Blanes ${SEASON_YEAR} | Costa Brava`,
      description: "Check boat rental prices in Blanes. No license from 70\u20ac/h. Licensed from 175\u20ac/2h. Fuel included. Low, mid and high season rates.",
    },
    fr: {
      title: `Tarifs Location Bateaux \u00e0 l'Heure Blanes ${SEASON_YEAR} | Costa Brava`,
      description: "Consultez les tarifs de location de bateaux a Blanes. Sans permis des 70\u20ac/h. Essence incluse. Tarifs basse, moyenne et haute saison.",
    },
    de: {
      title: `Bootsverleih Preise pro Stunde Blanes ${SEASON_YEAR} | Costa Brava`,
      description: "Bootsverleih-Preise in Blanes. Ohne Fuhrerschein ab 70\u20ac/h. Benzin inklusive. Neben-, Mittel- und Hochsaison-Preise.",
    },
    ca: {
      title: `Preus Lloguer Barques per Hores Blanes ${SEASON_YEAR} | Costa Brava`,
      description: "Consulta els preus de lloguer de barques a Blanes. Sense llic\u00e8ncia des de 70\u20ac/h. Gasolina inclosa. Temporada baixa, mitja i alta.",
    },
    nl: {
      title: `Bootverhuur Prijzen per Uur Blanes ${SEASON_YEAR} | Costa Brava`,
      description: "Bekijk bootverhuur prijzen in Blanes. Zonder vaarbewijs vanaf 70\u20ac/u. Brandstof inbegrepen. Laag-, midden- en hoogseizoen.",
    },
    it: {
      title: `Prezzi Noleggio Barche a Ore Blanes ${SEASON_YEAR} | Costa Brava`,
      description: "Consulta i prezzi di noleggio barche a Blanes. Senza patente da 70\u20ac/h. Carburante incluso. Bassa, media e alta stagione.",
    },
    ru: {
      title: `\u0426\u0435\u043d\u044b \u0410\u0440\u0435\u043d\u0434\u044b \u041b\u043e\u0434\u043e\u043a \u041f\u043e\u0447\u0430\u0441\u043e\u0432\u043e \u0411\u043b\u0430\u043d\u0435\u0441 ${SEASON_YEAR} | Costa Brava`,
      description: "\u0423\u0437\u043d\u0430\u0439\u0442\u0435 \u0446\u0435\u043d\u044b \u0430\u0440\u0435\u043d\u0434\u044b \u043b\u043e\u0434\u043e\u043a \u0432 \u0411\u043b\u0430\u043d\u0435\u0441\u0435. \u0411\u0435\u0437 \u043b\u0438\u0446\u0435\u043d\u0437\u0438\u0438 \u043e\u0442 70\u20ac/\u0447. \u0422\u043e\u043f\u043b\u0438\u0432\u043e \u0432\u043a\u043b\u044e\u0447\u0435\u043d\u043e. \u041d\u0438\u0437\u043a\u0438\u0439, \u0441\u0440\u0435\u0434\u043d\u0438\u0439 \u0438 \u0432\u044b\u0441\u043e\u043a\u0438\u0439 \u0441\u0435\u0437\u043e\u043d.",
    },
  },
  // Long-tail: these map to existing SPA routes but give AI crawlers ultra-specific meta
  "/destinos": {
    es: {
      title: "Destinos en Barco desde Blanes | Calas y Playas Costa Brava",
      description: "Destinos en barco desde Puerto de Blanes: Cala Brava, Lloret de Mar, Tossa de Mar, Sant Francesc. Rutas con tiempos y distancias.",
      ogTitle: `Destinos en Barco desde Blanes | Costa Brava ${SEASON_YEAR}`,
      ogDescription: "Explora calas secretas y playas desde Puerto de Blanes. 5 destinos a menos de 45 minutos.",
    },
    en: {
      title: "Boat Destinations from Blanes | Coves & Beaches Costa Brava",
      description: "Discover all destinations accessible by boat from Blanes Port: Cala Brava, Lloret de Mar, Tossa de Mar, Sant Francesc and more.",
    },
    fr: {
      title: "Destinations en Bateau depuis Blanes | Criques Costa Brava",
      description: "Decouvrez toutes les destinations accessibles en bateau depuis le Port de Blanes. Criques secretes et plages paradisiaques.",
    },
    de: {
      title: "Bootsziele ab Blanes | Buchten & Strände Costa Brava",
      description: "Entdecken Sie alle Bootsziele ab Blanes Hafen: Cala Brava, Lloret de Mar, Tossa de Mar und mehr.",
    },
    ca: {
      title: "Destinacions des de Blanes | Cales i Platges Costa Brava",
      description: "Descobreix totes les destinacions accessibles en barca des del Port de Blanes. Cales secretes i platges paradis\u00edaques.",
    },
    nl: {
      title: "Bestemmingen vanuit Blanes | Baaien Costa Brava",
      description: "Ontdek alle bestemmingen bereikbaar per boot vanuit Haven Blanes. Geheime baaien en paradijselijke stranden.",
    },
    it: {
      title: "Destinazioni da Blanes | Calette Costa Brava",
      description: "Scopri tutte le destinazioni raggiungibili in barca dal Porto di Blanes. Calette segrete e spiagge paradisiache.",
    },
    ru: {
      title: "\u041d\u0430\u043f\u0440\u0430\u0432\u043b\u0435\u043d\u0438\u044f \u043d\u0430 \u041b\u043e\u0434\u043a\u0435 \u0438\u0437 \u0411\u043b\u0430\u043d\u0435\u0441\u0430 | \u0411\u0443\u0445\u0442\u044b \u0438 \u041f\u043b\u044f\u0436\u0438 \u041a\u043e\u0441\u0442\u0430-\u0411\u0440\u0430\u0432\u0430",
      description: "\u041e\u0442\u043a\u0440\u043e\u0439\u0442\u0435 \u0432\u0441\u0435 \u043d\u0430\u043f\u0440\u0430\u0432\u043b\u0435\u043d\u0438\u044f, \u0434\u043e\u0441\u0442\u0443\u043f\u043d\u044b\u0435 \u043d\u0430 \u043b\u043e\u0434\u043a\u0435 \u0438\u0437 \u043f\u043e\u0440\u0442\u0430 \u0411\u043b\u0430\u043d\u0435\u0441. \u0421\u0435\u043a\u0440\u0435\u0442\u043d\u044b\u0435 \u0431\u0443\u0445\u0442\u044b \u0438 \u0440\u0430\u0439\u0441\u043a\u0438\u0435 \u043f\u043b\u044f\u0436\u0438.",
    },
  },
  "/alquiler-barcos-cerca-barcelona": {
    es: {
      title: "Alquiler Barcos cerca Barcelona | Blanes a 70 min",
      description: "Alquila barcos sin licencia a 70 minutos de Barcelona. Blanes, Costa Brava. Mejores precios, aguas cristalinas. Desde 70\u20ac. Gasolina incluida.",
    },
    en: {
      title: "Boat Rental near Barcelona | Blanes 70min | Costa Brava",
      description: "Rent boats without license 70 minutes from Barcelona. Blanes, Costa Brava. Best prices, crystal clear water. From 70\u20ac. Fuel included.",
    },
    ca: {
      title: "Lloguer Barques prop Barcelona | Blanes a 70 min",
      description: "Lloga barques sense llic\u00e8ncia a 70 minuts de Barcelona. Blanes, Costa Brava. Millors preus, aig\u00fces cristal\u00b7lines. Des de 70\u20ac.",
    },
    fr: {
      title: "Location Bateaux pr\u00e8s Barcelone | Blanes \u00e0 70 min",
      description: "Louez des bateaux sans permis \u00e0 70 minutes de Barcelone. Blanes, Costa Brava. Meilleurs prix, eaux cristallines. D\u00e8s 70\u20ac.",
    },
    de: {
      title: "Bootsverleih nahe Barcelona | Blanes 70min | Costa Brava",
      description: "Boote ohne F\u00fchrerschein mieten, 70 Minuten von Barcelona. Blanes, Costa Brava. Beste Preise, kristallklares Wasser. Ab 70\u20ac.",
    },
    nl: {
      title: "Bootverhuur nabij Barcelona | Blanes 70min | Costa Brava",
      description: "Huur boten zonder vaarbewijs op 70 minuten van Barcelona. Blanes, Costa Brava. Beste prijzen, kristalhelder water. Vanaf 70\u20ac.",
    },
    it: {
      title: "Noleggio Barche vicino Barcellona | Blanes a 70 min",
      description: "Noleggia barche senza patente a 70 minuti da Barcellona. Blanes, Costa Brava. Migliori prezzi, acque cristalline. Da 70\u20ac.",
    },
    ru: {
      title: "\u0410\u0440\u0435\u043d\u0434\u0430 \u041b\u043e\u0434\u043e\u043a \u0440\u044f\u0434\u043e\u043c \u0441 \u0411\u0430\u0440\u0441\u0435\u043b\u043e\u043d\u043e\u0439 | \u0411\u043b\u0430\u043d\u0435\u0441 70\u043c\u0438\u043d | \u041a\u043e\u0441\u0442\u0430-\u0411\u0440\u0430\u0432\u0430",
      description: "\u0410\u0440\u0435\u043d\u0434\u0443\u0439\u0442\u0435 \u043b\u043e\u0434\u043a\u0438 \u0431\u0435\u0437 \u043b\u0438\u0446\u0435\u043d\u0437\u0438\u0438 \u0432 70 \u043c\u0438\u043d\u0443\u0442\u0430\u0445 \u043e\u0442 \u0411\u0430\u0440\u0441\u0435\u043b\u043e\u043d\u044b. \u0411\u043b\u0430\u043d\u0435\u0441, \u041a\u043e\u0441\u0442\u0430-\u0411\u0440\u0430\u0432\u0430. \u041b\u0443\u0447\u0448\u0438\u0435 \u0446\u0435\u043d\u044b. \u041e\u0442 70\u20ac.",
    },
  },
  "/alquiler-barcos-costa-brava": {
    es: {
      title: "Alquiler Barcos Costa Brava | Sin Licencia 70\u20ac/h | 4.8\u2605",
      description: "Alquila barco en la Costa Brava desde Puerto de Blanes. 9 barcos (sin y con licencia), 70\u20ac/h, gasolina incluida. Calas v\u00edrgenes Blanes-Tossa. 4.8\u2605 Google.",
    },
    en: {
      title: `Boat Rental Costa Brava ${SEASON_YEAR} | No License from 70\u20ac/h`,
      description: `Rent boats on the Costa Brava from Blanes Port. 5 no-license boats from 70\u20ac/h, fuel included. Hidden coves Blanes-Tossa. 4.8\u2605 ${BUSINESS_REVIEW_COUNT_STR} reviews.`,
    },
    ca: {
      title: `Lloguer Barques Costa Brava ${SEASON_YEAR} | Sense Llic\u00e8ncia 70\u20ac/h`,
      description: `Lloga barques a la Costa Brava des del Port de Blanes. 5 barques sense llic\u00e8ncia des de 70\u20ac/h. Cales verges Blanes-Tossa. 4.8\u2605 ${BUSINESS_REVIEW_COUNT_STR} ressenyes.`,
    },
    fr: {
      title: `Location Bateaux Costa Brava ${SEASON_YEAR} | Sans Permis 70\u20ac/h`,
      description: "Louez des bateaux sur la Costa Brava depuis le Port de Blanes. 5 bateaux sans permis d\u00e8s 70\u20ac/h, carburant inclus. Criques Blanes-Tossa. 4.8★.",
    },
    de: {
      title: `Bootsverleih Costa Brava ${SEASON_YEAR} | Ohne F\u00fchrerschein 70\u20ac/h`,
      description: "Mieten Sie Boote an der Costa Brava ab Hafen Blanes. 5 Boote ohne F\u00fchrerschein ab 70\u20ac/h, Kraftstoff inklusive. Buchten Blanes-Tossa. 4.8★.",
    },
    nl: {
      title: `Bootverhuur Costa Brava ${SEASON_YEAR} | Zonder Vaarbewijs 70\u20ac/u`,
      description: "Huur boten aan de Costa Brava vanuit Haven Blanes. 5 boten zonder vaarbewijs vanaf 70\u20ac/u, brandstof inbegrepen. Baaien Blanes-Tossa. 4.8★.",
    },
    it: {
      title: `Noleggio Barche Costa Brava ${SEASON_YEAR} | Senza Patente 70\u20ac/h`,
      description: "Noleggia barche sulla Costa Brava dal Porto di Blanes. 5 barche senza patente da 70\u20ac/h, carburante incluso. Calette Blanes-Tossa. 4.8★.",
    },
    ru: {
      title: `\u0410\u0440\u0435\u043d\u0434\u0430 \u041b\u043e\u0434\u043e\u043a \u041a\u043e\u0441\u0442\u0430-\u0411\u0440\u0430\u0432\u0430 ${SEASON_YEAR} | \u0411\u0435\u0437 \u041b\u0438\u0446\u0435\u043d\u0437\u0438\u0438 \u043e\u0442 70\u20ac/\u0447`,
      description: "\u0410\u0440\u0435\u043d\u0434\u0443\u0439\u0442\u0435 \u043b\u043e\u0434\u043a\u0438 \u043d\u0430 \u041a\u043e\u0441\u0442\u0430-\u0411\u0440\u0430\u0432\u0435 \u0438\u0437 \u043f\u043e\u0440\u0442\u0430 \u0411\u043b\u0430\u043d\u0435\u0441. 5 \u043b\u043e\u0434\u043e\u043a \u0431\u0435\u0437 \u043b\u0438\u0446\u0435\u043d\u0437\u0438\u0438 \u043e\u0442 70\u20ac/\u0447, \u0442\u043e\u043f\u043b\u0438\u0432\u043e \u0432\u043a\u043b\u044e\u0447\u0435\u043d\u043e. \u0411\u0443\u0445\u0442\u044b \u0411\u043b\u0430\u043d\u0435\u0441-\u0422\u043e\u0441\u0441\u0430. 4.8★.",
    },
  },
  "/boat-rental-costa-brava": {
    en: {
      title: "Boat Rental Costa Brava | No License from 70\u20ac/h, Blanes",
      description: `Rent a boat in Blanes, Costa Brava from €70/h. License-free, fuel included, up to 5 people. 4.8★ · ${BUSINESS_REVIEW_COUNT_STR} Google reviews · 15 min training · book online.`,
      ogTitle: "Boat Rental Costa Brava — From Blanes Port",
      ogDescription: "Explore Spain's most beautiful coastline by boat. No license needed. From 70\u20ac/hour.",
    },
    es: {
      title: "Boat Rental Costa Brava | No License from 70\u20ac/h, Blanes",
      description: `Rent a boat in Blanes, Costa Brava from €70/h. License-free, fuel included, up to 5 people. 4.8★ · ${BUSINESS_REVIEW_COUNT_STR} Google reviews · 15 min training · book online.`,
    },
  },
  "/excursion-snorkel-barco-blanes": {
    es: {
      title: "Snorkel en Barco Blanes | Calas Cristalinas desde 70€/h",
      description: "Excursion snorkel en barco desde Blanes. Calas de aguas cristalinas, fauna marina, equipo incluido. Sin licencia desde 70€/h. 4.8★ Google. Reserva online.",
      ogTitle: "Snorkel en Barco desde Blanes | Calas Secretas Costa Brava",
      ogDescription: "Descubre los mejores spots de snorkel en barco desde Blanes. Aguas cristalinas, peces y posidonia.",
    },
    en: {
      title: "Snorkeling Boat Trip Blanes | Crystal Coves from 70€/h",
      description: "Snorkeling boat trip from Blanes. Crystal clear coves, marine life, equipment included. No license from 70€/h. 4.8★ Google. Book online.",
    },
    ca: {
      title: "Snorkel en Barca Blanes | Cales Cristal·lines des de 70€/h",
      description: "Excursio snorkel en barca des de Blanes. Cales d'aigues cristal·lines, fauna marina, equip inclos. Sense llicencia des de 70€/h. Reserva online.",
    },
    fr: {
      title: "Snorkeling en Bateau Blanes | Criques Costa Brava dès 70€/h",
      description: "Excursion snorkeling en bateau depuis Blanes. Criques aux eaux cristallines, faune marine. Sans permis dès 70€/h. 4.8★ Google. Réservez en ligne.",
    },
    de: {
      title: "Schnorcheln per Boot Blanes | Klare Buchten ab 70€/h",
      description: "Schnorchel-Bootsausflug ab Blanes. Kristallklare Buchten, Meeresfauna. Ohne Führerschein ab 70€/h. 4.8★ Google. Online buchen.",
    },
    nl: {
      title: "Snorkelen per Boot Blanes | Heldere Baaien vanaf 70€/u",
      description: "Snorkelboottocht vanuit Blanes. Kristalheldere baaien, zeeleven. Zonder vaarbewijs vanaf 70€/u. 4.8★ Google. Boek online.",
    },
    it: {
      title: "Snorkeling in Barca Blanes | Calette Cristalline da 70€/h",
      description: "Escursione snorkeling in barca da Blanes. Calette cristalline, fauna marina. Senza patente da 70€/h. 4.8★ Google. Prenota online.",
    },
    ru: {
      title: "Снорклинг на Лодке Бланес | Бухты Коста-Брава от 70€/ч",
      description: "Снорклинг-экскурсия на лодке из Бланеса. Кристально чистые бухты, морская фауна. Без лицензии от 70€/ч. 4.8★ Google. Бронируйте онлайн.",
    },
  },
  "/barco-familias-costa-brava": {
    es: {
      title: "Alquiler Barco Familias Blanes | Seguro desde 70€/h",
      description: "Alquiler barco para familias en Blanes. Barcos estables, seguros para niños. Sin licencia desde 70€/h, gasolina incluida. 4.8★ Google. Reserva online.",
      ogTitle: "Barco en Familia Costa Brava | Seguro para Niños desde 70€/h",
      ogDescription: "Barcos ideales para familias con niños en Blanes. Estables, seguros, fáciles de pilotar. Gasolina incluida.",
    },
    en: {
      title: "Family Boat Rental Blanes | Safe & Fun from 70€/h",
      description: "Family boat rental in Blanes. Stable boats, safe for kids. No license from 70€/h, fuel included. 4.8★ Google. Book online.",
    },
    ca: {
      title: "Lloguer Barca Famílies Blanes | Divertit des de 70€/h",
      description: "Lloguer barca per a families a Blanes. Barques estables, segures per a nens. Sense llicencia des de 70€/h, gasolina inclosa. Reserva online.",
    },
    fr: {
      title: "Location Bateau Familles Blanes | Sûr & Amusant dès 70€/h",
      description: "Location bateau pour familles à Blanes. Bateaux stables, sûrs pour les enfants. Sans permis dès 70€/h, carburant inclus. 4.8★ Google.",
    },
    de: {
      title: "Familienboot Costa Brava | Sicher & Spaß ab 70€/h Blanes",
      description: "Bootsverleih für Familien in Blanes. Stabile Boote, sicher für Kinder. Ohne Führerschein ab 70€/h, Kraftstoff inklusive. 4.8★ Google.",
    },
    nl: {
      title: "Gezinsboot Costa Brava | Veilig & Leuk vanaf 70€/u Blanes",
      description: "Bootverhuur voor gezinnen in Blanes. Stabiele boten, veilig voor kinderen. Zonder vaarbewijs vanaf 70€/u, brandstof inbegrepen. 4.8★ Google.",
    },
    it: {
      title: "Barca per Famiglie Blanes | Sicura e Divertente da 70€/h",
      description: "Noleggio barca per famiglie a Blanes. Barche stabili, sicure per bambini. Senza patente da 70€/h, carburante incluso. 4.8★ Google.",
    },
    ru: {
      title: "Лодка для Семей Бланес | Безопасно и Весело от 70€/ч",
      description: "Аренда лодки для семей в Бланесе. Стабильные лодки, безопасные для детей. Без лицензии от 70€/ч, топливо включено. 4.8★ Google.",
    },
  },
  "/paseo-atardecer-barco-blanes": {
    es: {
      title: "Paseo en Barco al Atardecer Blanes | Sunset desde 70€/h",
      description: "Paseo en barco al atardecer desde Blanes. Puesta de sol sobre la Costa Brava, calas doradas. Sin licencia desde 70€/h. 4.8★ Google. Reserva online.",
      ogTitle: "Sunset Boat Trip Blanes | Atardecer en la Costa Brava",
      ogDescription: "Vive un atardecer mágico en barco desde Blanes. Puesta de sol, calas doradas, experiencia inolvidable.",
    },
    en: {
      title: "Sunset Boat Trip Blanes | Golden Hour Costa Brava from 70€/h",
      description: "Sunset boat trip from Blanes. Golden hour over Costa Brava, stunning coves. No license from 70€/h. 4.8★ Google. Book online.",
    },
    ca: {
      title: "Passeig en Barca al Capvespre Blanes | des de 70€/h",
      description: "Passeig en barca al capvespre des de Blanes. Posta de sol sobre la Costa Brava, cales daurades. Sense llicencia des de 70€/h. Reserva online.",
    },
    fr: {
      title: "Bateau Coucher de Soleil Blanes | Costa Brava dès 70€/h",
      description: "Balade en bateau au coucher de soleil depuis Blanes. Lumière dorée sur la Costa Brava. Sans permis dès 70€/h. 4.8★ Google. Réservez.",
    },
    de: {
      title: "Sonnenuntergang Bootstour Blanes | Costa Brava ab 70€/h",
      description: "Bootstour zum Sonnenuntergang ab Blanes. Goldene Stunde über der Costa Brava. Ohne Führerschein ab 70€/h. 4.8★ Google. Online buchen.",
    },
    nl: {
      title: "Zonsondergang Boottocht Blanes | Costa Brava vanaf 70€/u",
      description: "Boottocht bij zonsondergang vanuit Blanes. Gouden uur boven de Costa Brava. Zonder vaarbewijs vanaf 70€/u. 4.8★ Google. Boek online.",
    },
    it: {
      title: "Gita in Barca al Tramonto Blanes | da 70€/h",
      description: "Gita in barca al tramonto da Blanes. Ora dorata sulla Costa Brava, calette dorate. Senza patente da 70€/h. 4.8★ Google. Prenota online.",
    },
    ru: {
      title: "Прогулка на Лодке на Закате Бланес | от 70€/ч",
      description: "Прогулка на лодке на закате из Бланеса. Золотой час над Коста-Бравой. Без лицензии от 70€/ч. 4.8★ Google. Бронируйте онлайн.",
    },
  },
  "/pesca-barco-blanes": {
    es: {
      title: "Pesca en Barco Blanes | Pesca Recreativa desde 70€/h",
      description: "Pesca recreativa en barco desde Blanes. Lubinas, doradas, sargos en aguas de Costa Brava. Sin licencia de navegación desde 70€/h. 4.8★ Google. Reserva online.",
      ogTitle: "Pesca en Barco desde Blanes | Costa Brava",
      ogDescription: "Sal a pescar desde Blanes. Lubinas, doradas, sargos. Barcos sin licencia. Gasolina incluida.",
    },
    en: {
      title: "Fishing Boat Trip Blanes | Recreational from 70€/h",
      description: "Recreational fishing by boat from Blanes. Sea bass, bream, sargo in Costa Brava waters. No boat license from 70€/h. 4.8★ Google. Book online.",
    },
    ca: {
      title: "Pesca en Barca Blanes | Pesca Recreativa des de 70€/h",
      description: "Pesca recreativa en barca des de Blanes. Llobarros, orades, sargs a la Costa Brava. Sense llicencia des de 70€/h. Reserva online.",
    },
    fr: {
      title: "Pêche en Bateau Blanes | Récréative dès 70€/h",
      description: "Pêche récréative en bateau depuis Blanes. Bars, dorades, sars en Costa Brava. Sans permis bateau dès 70€/h. 4.8★ Google. Réservez.",
    },
    de: {
      title: "Angeln per Boot Blanes | Freizeitfischen ab 70€/h",
      description: "Freizeitfischen per Boot ab Blanes. Wolfsbarsch, Goldbrassen an der Costa Brava. Ohne Bootsführerschein ab 70€/h. 4.8★ Google. Online buchen.",
    },
    nl: {
      title: "Vissen per Boot Blanes | Recreatief vanaf 70€/u",
      description: "Recreatief vissen per boot vanuit Blanes. Zeebaars, zeebrasem aan de Costa Brava. Zonder vaarbewijs vanaf 70€/u. 4.8★ Google. Boek online.",
    },
    it: {
      title: "Pesca in Barca Blanes | Pesca Ricreativa da 70€/h",
      description: "Pesca ricreativa in barca da Blanes. Spigole, orate, saraghi in Costa Brava. Senza patente nautica da 70€/h. 4.8★ Google. Prenota online.",
    },
    ru: {
      title: "Рыбалка на Лодке Бланес | Рекреационная от 70€/ч",
      description: "Рекреационная рыбалка на лодке из Бланеса. Сибас, дорада на Коста-Браве. Без лицензии на лодку от 70€/ч. 4.8★ Google. Бронируйте онлайн.",
    },
  },
  "/boat-rental-blanes": {
    en: {
      title: `Boat Rental Blanes Port ${SEASON_YEAR} | No License from 70\u20ac/h`,
      description: "Rent a boat at Blanes Port. No license needed from 70\u20ac/h, fuel included. 9 boats for 4-12 people. April to October. 4.8\u2605 Google. Book online.",
      ogTitle: `Boat Rental in Blanes | Port of Blanes ${SEASON_YEAR}`,
      ogDescription: "Rent boats in Blanes port. No license needed. Fuel included. 9 boats, 4-12 people. Book your adventure.",
    },
    es: {
      title: `Boat Rental in Blanes | Alquiler Barcos Blanes ${SEASON_YEAR}`,
      description: "Alquila un barco en el Puerto de Blanes. Sin licencia desde 70\u20ac/h, gasolina incluida. 9 barcos para 4-12 personas. Reserva online.",
    },
  },
};

// Cached base HTML to avoid re-reading from disk on every request
let cachedBaseHtml: string | null = null;

// Hashed filenames of the per-language i18n chunks (de-DzstEYSA.js, fr-…js, …).
// Built once from the assets dir (Vite emits no manifest — manifest:false in
// vite.config.ts). Lets injectMeta emit a <link rel="modulepreload"> so a
// non-Spanish visitor's translation chunk downloads in parallel with the main
// bundle instead of waiting for React to hydrate and lazy-import it.
let cachedLangChunkHrefs: Record<string, string> | null = null;

function buildLangChunkHrefs(distPath: string): Record<string, string> {
  const map: Record<string, string> = {};
  try {
    const assetsDir = path.resolve(distPath, "assets");
    const files = fs.readdirSync(assetsDir);
    for (const lang of SUPPORTED_LANGUAGES) {
      // Since the 2026-06-11 load audit (A2) EVERY locale, es included, is a
      // lazy chunk: the main entry no longer embeds Spanish.
      const re = new RegExp(`^${lang}-[A-Za-z0-9_-]+\\.js$`);
      const match = files.find((f) => re.test(f));
      if (match) map[lang] = `/assets/${match}`;
    }
  } catch {
    // dev mode or missing build — no preloads, harmless.
  }
  return map;
}

// LRU cache for final injected HTML to avoid repeated regex replacements.
// Keyed by "path:lang", TTL 5 minutes, max 200 entries.
const injectedHtmlCache = new Map<string, { html: string; timestamp: number }>();
const INJECTED_CACHE_TTL = 5 * 60 * 1000; // 5 minutes
const INJECTED_CACHE_MAX = 200;

function getCachedInjectedHtml(key: string): string | null {
  const entry = injectedHtmlCache.get(key);
  if (!entry) return null;
  if (Date.now() - entry.timestamp > INJECTED_CACHE_TTL) {
    injectedHtmlCache.delete(key);
    return null;
  }
  // Move to end for LRU ordering (Map preserves insertion order)
  injectedHtmlCache.delete(key);
  injectedHtmlCache.set(key, entry);
  return entry.html;
}

function setCachedInjectedHtml(key: string, html: string): void {
  // If key already exists, delete first so it moves to the end
  if (injectedHtmlCache.has(key)) {
    injectedHtmlCache.delete(key);
  }
  if (injectedHtmlCache.size >= INJECTED_CACHE_MAX) {
    // Evict oldest (first) entry
    const oldestKey = injectedHtmlCache.keys().next().value;
    if (oldestKey) injectedHtmlCache.delete(oldestKey);
  }
  injectedHtmlCache.set(key, { html, timestamp: Date.now() });
}

async function getBaseHtml(distPath: string): Promise<string> {
  if (!cachedBaseHtml) {
    let html = await fs.promises.readFile(
      path.resolve(distPath, "index.html"),
      "utf-8"
    );
    // The main CSS stays render-blocking on purpose (2026-08-16). It used to be
    // deferred with the media="print" + swap-on-load trick, but the listener was
    // registered at the end of <body>: whenever the sheet finished loading before
    // the parser got there (cached CSS — it ships immutable for a year — while
    // the blocking registerSW.js stalled the parser), the load event fired with no
    // listener attached and media stayed "print" FOREVER, serving the whole site
    // unstyled. Never re-defer this without a `if (link.sheet) swap()` guard.

    // Preload only the main entry JS in <head> to break the critical chain.
    // Do NOT preload vendor chunks (vendor-ui 255KB, vendor-charts 396KB, etc.)
    // — let the browser load them on demand via the module graph. Eager preloading
    // forces parse+eval of all vendors upfront, adding ~1s to JS execution time.
    const mainJsMatch = html.match(/<script type="module" crossorigin src="(\/assets\/[^"]+\.js)">/);
    if (mainJsMatch) {
      html = html.replace("</head>", `    <link rel="modulepreload" crossorigin href="${mainJsMatch[1]}">\n  </head>`);
    }
    // Remove Vite's body-injected vendor modulepreloads — they cause eager evaluation
    // of heavy chunks (vendor-ui, vendor-charts) that aren't needed for first paint.
    html = html.replace(/\s*<link rel="modulepreload" crossorigin href="\/assets\/vendor-[^"]+\.js">/g, "");

    // Remove the dev-mode base64 modulepreload (causes MIME type error in browser)
    html = html.replace(/\s*<link rel="modulepreload"[^>]*href="data:[^"]*"[^>]*>\s*/g, "");

    cachedBaseHtml = html;
    cachedLangChunkHrefs = buildLangChunkHrefs(distPath);
  }
  return cachedBaseHtml;
}

function injectMeta(
  html: string,
  meta: SEOMeta,
  canonicalUrl: string,
  extraJsonLd?: object,
  lang: LangCode = "es",
  availableLanguages?: readonly string[],
  noindex: boolean = false,
  canonicalOverride?: string,
  lcpPreload?: LcpPreload | LcpPreload[],
  suppressHreflang: boolean = false,
): string {
  // Live fleet numbers, applied to all of our marketing copy below so the
  // count/price never contradict /api/ai-context or llms.txt.
  const fleet = getFleetStats();
  const fx = (s: string): string => applyFleetStatsToText(s, fleet);
  const title = esc(fx(meta.title));
  const desc = esc(fx(meta.description));
  const ogTitle = esc(fx(meta.ogTitle || meta.title));
  const ogDesc = esc(fx(meta.ogDescription || meta.description));
  const twitterTitle = esc(fx(meta.twitterTitle || meta.ogTitle || meta.title));
  const twitterDesc = esc(fx(meta.twitterDescription || meta.ogDescription || meta.description));
  const ogImageAlt = esc(meta.ogImageAlt || DEFAULT_OG_IMAGE_ALT[lang] || DEFAULT_OG_IMAGE_ALT.es);
  const effectiveCanonical = canonicalOverride || canonicalUrl;

  let result = html;

  // Dynamic html lang attribute — Google uses this as primary language signal
  result = result.replace(/<html lang="[^"]*">/, `<html lang="${esc(lang)}">`);

  // Update og:locale to match detected language
  const OG_LOCALE_MAP: Record<LangCode, string> = {
    es: "es_ES", ca: "ca_ES", en: "en_GB", fr: "fr_FR",
    de: "de_DE", nl: "nl_NL", it: "it_IT", ru: "ru_RU",
  };
  result = result.replace(/<meta property="og:locale" content="[^"]*">/, `<meta property="og:locale" content="${OG_LOCALE_MAP[lang] || "es_ES"}">`);

  // Update meta language tag
  const LANG_NAME_MAP: Record<LangCode, string> = {
    es: "Spanish", ca: "Catalan", en: "English", fr: "French",
    de: "German", nl: "Dutch", it: "Italian", ru: "Russian",
  };
  result = result.replace(/<meta name="language" content="[^"]*">/, `<meta name="language" content="${LANG_NAME_MAP[lang] || "Spanish"}">`);

  result = result.replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`);
  result = result.replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${desc}">`);
  result = result.replace(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${ogTitle}">`);
  result = result.replace(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${ogDesc}">`);
  result = result.replace(/<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="${esc(BASE_URL + effectiveCanonical)}">`);
  result = result.replace(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${esc(BASE_URL + effectiveCanonical)}">`);

  // Twitter card + og:image:alt were hardcoded Spanish in client/index.html
  // until 2026-04-22; they are now rewritten per-language so shared previews
  // match the page locale.
  result = result.replace(/<meta property="og:image:alt" content="[^"]*">/, `<meta property="og:image:alt" content="${ogImageAlt}">`);
  result = result.replace(/<meta name="twitter:title" content="[^"]*">/, `<meta name="twitter:title" content="${twitterTitle}">`);
  result = result.replace(/<meta name="twitter:description" content="[^"]*">/, `<meta name="twitter:description" content="${twitterDesc}">`);
  result = result.replace(/<meta name="twitter:image:alt" content="[^"]*">/, `<meta name="twitter:image:alt" content="${ogImageAlt}">`);

  // When noindex is requested (non-ES non-home routes without real translation),
  // override the default robots meta to noindex,follow so crawlers respect the
  // canonical while still following outbound links for link-graph purposes.
  if (noindex) {
    result = result.replace(
      /<meta name="robots" content="[^"]*">/,
      `<meta name="robots" content="noindex, follow">`,
    );
  }

  // Strip hero image preloads on non-homepage routes (they cause "preloaded but not used" warnings)
  const isHome = canonicalUrl === "/" || /^\/[a-z]{2}\/?$/.test(canonicalUrl);
  if (!isHome) {
    result = result.replace(/\s*<link rel="preload" as="image"[^>]*hero-[^>]*>/g, "");
  }

  // Preload the active language's translation chunk. Every locale (es
  // included since the 2026-06-11 load audit) is a lazy chunk, and the app
  // gates its first render on it: without this modulepreload the chunk would
  // only be discovered after the entry executes, adding a full round trip.
  {
    const langHref = cachedLangChunkHrefs?.[lang];
    if (langHref) {
      result = result.replace(
        "</head>",
        `    <link rel="modulepreload" crossorigin href="${langHref}">\n</head>`,
      );
    }
  }

  // Emit a route-specific LCP image preload when the resolver provided one
  // (boat detail mini-hero, blog post featured image). This lets the browser
  // discover the LCP resource before React hydrates, closing the ~7s
  // resource-load-delay gap Lighthouse measured on 2026-04-21. The href/type
  // MUST match what the eventual <img> renders or the browser double-fetches.
  for (const image of lcpPreload ? [lcpPreload].flat() : []) {
    const attrs: string[] = [
      `rel="preload"`,
      `as="image"`,
      `fetchpriority="high"`,
      `href="${esc(image.href)}"`,
    ];
    if (image.imageType) attrs.push(`type="${esc(image.imageType)}"`);
    if (image.media) attrs.push(`media="${esc(image.media)}"`);
    const preloadTag = `<link ${attrs.join(" ")}>`;
    result = result.replace("</head>", `  ${preloadTag}\n</head>`);
  }

  // Replace og:image if a page-specific image is provided
  if (meta.ogImage) {
    const absImage = meta.ogImage.startsWith("http") ? meta.ogImage : `${BASE_URL}${meta.ogImage}`;
    const imageMime = absImage.toLowerCase().endsWith(".png") ? "image/png"
      : absImage.toLowerCase().endsWith(".jpg") || absImage.toLowerCase().endsWith(".jpeg") ? "image/jpeg"
      : "image/webp";
    result = result.replace(/<meta property="og:image" content="[^"]*">/, `<meta property="og:image" content="${esc(absImage)}">`);
    result = result.replace(/<meta name="twitter:image" content="[^"]*">/, `<meta name="twitter:image" content="${esc(absImage)}">`);
    result = result.replace(/<meta property="og:image:type" content="[^"]*">/, `<meta property="og:image:type" content="${imageMime}">`);
    if (meta.ogImageWidth && meta.ogImageHeight) {
      result = result.replace(/<meta property="og:image:width" content="[^"]*">/, `<meta property="og:image:width" content="${meta.ogImageWidth}">`);
      result = result.replace(/<meta property="og:image:height" content="[^"]*">/, `<meta property="og:image:height" content="${meta.ogImageHeight}">`);
    } else {
      result = result.replace(/\s*<meta property="og:image:width" content="[^"]*">/, "");
      result = result.replace(/\s*<meta property="og:image:height" content="[^"]*">/, "");
    }
    // Add og:image:secure_url for parsers that require explicit HTTPS reference
    result = result.replace("</head>", `  <meta property="og:image:secure_url" content="${esc(absImage)}" />\n</head>`);
  } else {
    // Default og:image (1200x630 landscape recommended by Facebook/LinkedIn)
    result = result.replace(/<meta property="og:image:width" content="[^"]*">/, `<meta property="og:image:width" content="1200">`);
    result = result.replace(/<meta property="og:image:height" content="[^"]*">/, `<meta property="og:image:height" content="630">`);
  }

  // Replace og:type if specified (e.g. "product" for boats, "article" for blog)
  if (meta.ogType) {
    result = result.replace(/<meta property="og:type" content="[^"]*">/, `<meta property="og:type" content="${esc(meta.ogType)}">`);
  }

  // Inject article:* meta tags for blog posts
  if (meta.articleMeta) {
    const articleTags: string[] = [];
    if (meta.articleMeta.publishedTime) {
      articleTags.push(`  <meta property="article:published_time" content="${esc(meta.articleMeta.publishedTime)}" />`);
    }
    if (meta.articleMeta.modifiedTime) {
      articleTags.push(`  <meta property="article:modified_time" content="${esc(meta.articleMeta.modifiedTime)}" />`);
    }
    if (meta.articleMeta.author) {
      articleTags.push(`  <meta property="article:author" content="${esc(meta.articleMeta.author)}" />`);
    }
    if (meta.articleMeta.section) {
      articleTags.push(`  <meta property="article:section" content="${esc(meta.articleMeta.section)}" />`);
    }
    if (meta.articleMeta.tags) {
      for (const tag of meta.articleMeta.tags) {
        articleTags.push(`  <meta property="article:tag" content="${esc(tag)}" />`);
      }
    }
    if (articleTags.length > 0) {
      result = result.replace("</head>", `${articleTags.join("\n")}\n</head>`);
    }

    // Blog-lang noindex is now handled by the caller via computeTranslationIndex +
    // the generic noindex flag on injectMeta. A blog post is indexable for non-ES
    // langs only if it has a real titleByLang[lang] translation.
  }

  // Replace fallback JSON-LD with page-specific JSON-LD to avoid duplicate schemas
  if (extraJsonLd) {
    // Remove the hardcoded fallback JSON-LD from index.html (LocalBusiness + WebSite graph)
    result = result.replace(/\s*<script type="application\/ld\+json">[\s\S]*?<\/script>/, "");
    // Inject page-specific JSON-LD (fleet/price prose aligned to the live fleet)
    const jsonLdTag = `\n  <script type="application/ld+json">\n${fx(JSON.stringify(extraJsonLd, null, 2))}\n  </script>`;
    result = result.replace("</head>", `${jsonLdTag}\n</head>`);
  }

  // Inject hreflang tags for all supported languages + x-default
  // Use switchLanguagePath to generate localized URLs for each language
  if (suppressHreflang) return result;
  const langsToEmit = availableLanguages || SUPPORTED_LANGUAGES;
  const hreflangTags = langsToEmit.map(hrefLang => {
    const hreflangCode = HREFLANG_CODES[hrefLang as LangCode] || hrefLang;
    const localizedPath = localizedAlternatePath(canonicalUrl, hrefLang as LangCode);
    return `  <link rel="alternate" hreflang="${hreflangCode}" href="${esc(BASE_URL + localizedPath)}" />`;
  });
  // x-default points to the Spanish version
  const xDefaultPath = localizedAlternatePath(canonicalUrl, "es");
  hreflangTags.push(`  <link rel="alternate" hreflang="x-default" href="${esc(BASE_URL + xDefaultPath)}" />`);
  result = result.replace("</head>", `${hreflangTags.join("\n")}\n</head>`);

  return result;
}

/**
 * Inject SSR body fallback HTML inside <div id="root">. Solves the "URL is not
 * indexable — problems detected during live test" rejection that GSC reports
 * for 100% client-rendered pages with empty body. Crawlers that don't execute
 * JS (or fail to) still see semantic content with H1, description, and key
 * structured data. Removed by client/src/main.tsx before React hydrates.
 *
 * Subset semantic of the React-rendered content — no cloaking risk.
 *
 * Fleet numbers go through applyFleetStatsToText, same as the meta tags and the
 * JSON-LD: the fallback carries "9 boats / 5 license-free" baselines (from the
 * i18n summaryGeo and the hardcoded facts) and without this the crawler-facing
 * body advertised a fleet size the JSON-LD right above it already contradicted.
 */
function injectBodyFallback(html: string, fallbackHtml: string, heroShell = ""): string {
  if (!fallbackHtml && !heroShell) return html;
  const withLiveStats = fallbackHtml ? applyFleetStatsToText(fallbackHtml, getFleetStats()) : "";
  const fallback = withLiveStats ? `<div id="seo-fallback" data-cowork-seo-fallback>${withLiveStats}</div>` : "";
  return html.replace('<div id="root"></div>', `<div id="root">${heroShell}${fallback}</div>`);
}

interface HeroShellCopy {
  title?: string;
  titleShort?: string;
  subtitleLine1?: string;
  subtitleShort?: string;
}

/**
 * Home only: the first paint, before React. A visual twin of client/src/components/Hero.tsx (same classes, from
 * shared/framedHero.ts) with the frame, photo, headline and subtitle, so the LCP lands as soon as the CSS and the
 * preloaded photo do instead of waiting for the JS bundle. aria-hidden: the semantic copy for crawlers and assistive
 * tech is #seo-fallback. React's first commit clears #root, so the swap needs no JS of its own.
 */
function buildHomeHeroShell(h: HeroShellCopy | undefined): string {
  if (!h?.title) return "";
  const cls = (...c: string[]) => twMerge(c.join(" "));
  const pair = (short: string | undefined, full: string) =>
    short
      ? `<span class="whitespace-pre sm:hidden">${esc(short)}</span><span class="max-sm:hidden">${esc(keepBoatClub(full))}</span>`
      : esc(keepBoatClub(full));
  const sub = h.subtitleLine1 ? `<p class="${FRAMED.subtitle}">${pair(h.subtitleShort, h.subtitleLine1)}</p>` : "";
  return `<div id="hero-shell" aria-hidden="true" style="--h1-em:${homeTitleEm(h.titleShort)}"><div class="${FRAMED.section}"><div class="${FRAMED.card}"><div class="${cls(FRAMED.media, HOME_HERO.media)}"><div class="${FRAMED.zoom}"><picture><source media="(min-width: 768px)" type="image/avif" srcset="/images/hero/hero-dive-desktop.avif"><source media="(max-width: 767px)" type="image/avif" srcset="/images/hero/hero-dive-mobile.avif"><source media="(min-width: 768px)" type="image/webp" srcset="/images/hero/hero-dive-desktop.webp"><source media="(max-width: 767px)" type="image/webp" srcset="/images/hero/hero-dive-mobile.webp"><img src="/images/hero/hero-dive-mobile.webp" alt="" class="${HOME_HERO.img}" width="1920" height="1372" fetchpriority="high"></picture></div><div class="${cls(FRAMED.scrim, HOME_HERO.scrim)}"></div></div><div class="${FRAMED.copy}"><div class="${cls(FRAMED.h1, HOME_HERO.h1)}">${pair(h.titleShort, h.title)}</div>${sub}</div></div></div></div>`;
}

// Build AggregateRating schema from cached Google Business Profile stats.
// Cache is hydrated from DB at startup + refreshed hourly via businessStatsCache.
// Source of truth: weekly Places API sync → business_stats table.
function buildAggregateRating(): object {
  const stats = getCurrentStats();
  return {
    "@type": "AggregateRating",
    ratingValue: stats.rating.toFixed(1),
    bestRating: "5",
    worstRating: "1",
    reviewCount: String(stats.userRatingCount),
  };
}

// Geographic hierarchy for location schemas (aggressive entity stacking)
const GEO_HIERARCHY = {
  "@type": "Place",
  name: "Blanes",
  sameAs: "https://en.wikipedia.org/wiki/Blanes",
  containedInPlace: {
    "@type": "AdministrativeArea",
    name: "Girona",
    sameAs: "https://en.wikipedia.org/wiki/Province_of_Girona",
    containedInPlace: {
      "@type": "AdministrativeArea",
      name: "Catalunya",
      sameAs: "https://en.wikipedia.org/wiki/Catalonia",
      containedInPlace: {
        "@type": "Country",
        name: "Spain",
        sameAs: "https://en.wikipedia.org/wiki/Spain",
      },
    },
  },
};

// Service schema with AggregateOffer for landing pages. NO aggregateRating: the GBP
// rating is the business's, so it lives only in the LocalBusiness node (home, /testimonios,
// /api/ai-context); borrowing it for a Service risks rich-result invalidation. Callers pass
// getSegmentPriceRange(segment) so low/high derive from live boat pricing, never literals.
function buildLandingService(
  serviceName: string,
  description: string,
  priceRange: { low: number; high: number },
): object {
  return {
    "@type": "Service",
    name: serviceName,
    description,
    provider: { "@type": "LocalBusiness", "@id": `${BASE_URL}/#organization` },
    areaServed: GEO_HIERARCHY,
    offers: {
      "@type": "AggregateOffer",
      lowPrice: String(priceRange.low),
      highPrice: String(priceRange.high),
      priceCurrency: "EUR",
      availability: "https://schema.org/InStock",
      availabilityStarts: `${SEASON_YEAR}-04-01`,
      availabilityEnds: `${SEASON_YEAR}-10-31`,
      priceValidUntil: `${SEASON_YEAR}-10-31`,
      seller: { "@type": "LocalBusiness", "@id": `${BASE_URL}/#organization` },
    },
  };
}

// Build Product JSON-LD for a boat detail page
// NO aggregateRating, NO review. Until 2026-07-28 this schema carried five
// invented reviews per boat and a made-up per-boat rating (server/data/
// boatReviewStats.ts, deleted): fake review rich results, against Google's
// review policy and against the owner's 2026-06-11 decision to drop the
// synthetic dataset. That purge missed this file because an April audit had
// mislabelled it as real per-product data.
//
// The business rating is not a substitute either: 4.8/400 are reviews of the
// company, not of this boat, and borrowing them for a Product is the same
// rich-result invalidation the jet ski Service schemas already opt out of.
// Stars come back here only with genuine per-boat reviews.
//
// Prices: Offer / AggregateOffer from the real blocks of boat.pricing (shared/boatPageMeta.ts
// buildBoatOffer), never a per-hour UnitPriceSpecification carrying a 2 h price. Name, description,
// url, breadcrumb and FAQ are localized and identical to what BoatDetailPage renders.
export interface BoatSchemaInput {
  id: string;
  name: string;
  requiresLicense: boolean;
  capacity: number;
  description?: string | null;
  subtitle?: string | null;
  licenseType?: string | null;
  included?: string[] | null;
  pricing?: unknown;
  specifications?: { engine?: string; length?: string; capacity?: string } | null;
  imageUrl: string | null;
  imageGallery: string[] | null;
}

// One FAQ source for the Product JSON-LD and the visible SSR body of a boat page.
function buildBoatFaqFor(boat: BoatSchemaInput, lang: LangCode): { title: string; items: ReturnType<typeof buildBoatFaqItems> } {
  const t = I18N_BY_LANG[lang] ?? i18nEs;
  const boatName = translateBoatText(boat.name, lang);
  const faqText = { ...(t.boatFaq ?? i18nEs.boatFaq), licenseTypes: t.licenseTypes ?? i18nEs.licenseTypes } as BoatFaqText;
  const faqCapacity = parseInt(boat.specifications?.capacity?.split(" ")[0] || String(boat.capacity), 10) || boat.capacity;
  const items = buildBoatFaqItems(
    {
      name: boatName,
      capacity: faqCapacity,
      requiresLicense: boat.requiresLicense,
      captained: isCaptainedBoat(boat.id),
      licenseType: boat.licenseType,
      pricing: boatFaqPricing(boat.id, boat.pricing),
      included: boatIncludedItems(boat.included, lang),
    },
    faqText,
  );
  return { title: buildBoatFaqTitle({ name: boatName }, faqText), items };
}

export function buildBoatProductSchema(boat: BoatSchemaInput, lang: LangCode): object {
  const t = I18N_BY_LANG[lang] ?? i18nEs;
  const boatName = translateBoatText(boat.name, lang);
  const captained = isCaptainedBoat(boat.id);
  const homeUrl = `${BASE_URL}${getLocalizedPath("home", lang)}`;
  const boatUrl = `${BASE_URL}${getLocalizedPath("boatDetail", lang, { slug: boat.id })}`;
  const offers = buildBoatOffer(boat.id, boat.pricing, {
    seasonYear: SEASON_YEAR,
    sellerId: `${BASE_URL}/#organization`,
    sellerName: "Costa Brava Rent a Boat",
  });

  // Same text the page shows: i18n description first, then the boat row (never invented).
  const description =
    (t.boatDescriptions as Record<string, string> | undefined)?.[boat.id] ||
    boat.description ||
    buildBoatPageMeta(boat, lang).description;

  // Real data only: the length comes from the boat row, never inferred from the model name.
  const hp = boat.specifications?.engine?.match(/(\d+)\s*(?:cv|hp|ch|ps)\b/i)?.[1];
  const additionalProperty: Array<Record<string, unknown>> = [
    { "@type": "PropertyValue", name: "Capacity", value: boat.capacity, unitText: "persons" },
  ];
  if (hp) additionalProperty.push({ "@type": "PropertyValue", name: "Engine power", value: Number(hp), unitText: "CV" });
  // boatData.ts is the source of truth for the registered length; the DB row can lag behind it
  // (Pacific Craft 625 kept "6,24m" there after the owner arbitrated 5,90 m).
  const lengthRaw = BOAT_DATA[boat.id]?.specifications?.length ?? boat.specifications?.length;
  const lengthM = lengthRaw ? Number(lengthRaw.match(/\d+(?:[.,]\d+)?/)?.[0]?.replace(",", ".")) : NaN;
  if (Number.isFinite(lengthM) && lengthM > 0) {
    additionalProperty.push({ "@type": "PropertyValue", name: "Length", value: { "@type": "QuantitativeValue", value: lengthM, unitCode: "MTR" } });
  }

  let imgUrl: string | undefined;
  const resolved = resolveBoatImagePath(boat.imageUrl) || resolveBoatImagePath(boat.id);
  if (resolved) {
    imgUrl = resolved.startsWith("http") ? resolved : `${BASE_URL}${resolved}`;
  }

  const schema: Record<string, unknown> = {
    "@type": "Product",
    "@id": `${boatUrl}#product`,
    name: boatName,
    description,
    url: boatUrl,
    sku: boat.id,
    brand: {
      "@type": "Brand",
      name: "Costa Brava Rent a Boat",
    },
    category: captained
      ? "Private boat excursion with skipper"
      : boat.requiresLicense ? "Licensed Boat Rental" : "Boat Rental",
    audience: {
      "@type": "PeopleAudience",
      requiredMinAge: 18,
    },
    additionalProperty,
    ...(offers && { offers }),
  };

  if (imgUrl) {
    const allImages = [imgUrl];
    if (boat.imageGallery?.length) {
      for (const img of boat.imageGallery) {
        const resolvedGallery = resolveBoatImagePath(img);
        if (!resolvedGallery) continue;
        const fullUrl = resolvedGallery.startsWith("http") ? resolvedGallery : `${BASE_URL}${resolvedGallery}`;
        if (!allImages.includes(fullUrl)) allImages.push(fullUrl);
      }
    }
    schema.image = allImages;
  }

  const breadcrumb = {
    "@type": "BreadcrumbList",
    "@id": `${boatUrl}#breadcrumb`,
    itemListElement: [
      { name: t.breadcrumbs.home, item: homeUrl },
      { name: t.breadcrumbs.fleet, item: `${homeUrl}#fleet` },
      { name: boatName, item: boatUrl },
    ].map((c, i) => ({ "@type": "ListItem", position: i + 1, ...c })),
  };

  // FAQ identical to the visible one (BoatDetailPage): same builder, same i18n bundle, same inputs.
  const { title: faqTitle, items: faqItems } = buildBoatFaqFor(boat, lang);
  const faq = {
    "@type": "FAQPage",
    "@id": `${boatUrl}#faq`,
    name: faqTitle,
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return { "@context": "https://schema.org", "@graph": [schema, breadcrumb, faq] };
}

// RD 1188/2025: from 2026-10-01 the licence-free boats are no longer rented and no rentable
// boat includes fuel. Shared post-era answers for the Maresme town landings (Malgrat, Santa
// Susanna, Calella, Pineda), picked with eraCopy at request time.
const POST_ERA_TOWN = {
  offerEn: "Powerboats with the Licencia de Navegacion (1-day course, no exam) from 175 EUR per 2 hours, or a private excursion with skipper.",
  offerEs: "Lanchas con Licencia de Navegación (curso de 1 día, sin examen) desde 175 EUR por 2 horas, o excursión privada con patrón.",
  priceEn: "Powerboats with the Licencia de Navegacion start from 175 EUR per 2 hours, fuel charged separately. Without a licence, the private excursion with skipper starts from 265 EUR per 2 hours.",
  priceEs: "Las lanchas con Licencia de Navegación cuestan desde 175 EUR por 2 horas, gasolina aparte. Sin título, la excursión privada con patrón cuesta desde 265 EUR por 2 horas.",
  licenceEn: "Yes, to skipper the boat yourself: from 1 October 2026 Spanish law (RD 1188/2025) requires a nautical licence to rent any motorboat. The Licencia de Navegacion is a 1-day course with no exam, and it covers our three powerboats. Without a licence, book the private excursion with skipper.",
  licenceEs: "Sí, para llevar tú el barco: desde el 1 de octubre de 2026 la ley (RD 1188/2025) exige título náutico para alquilar cualquier barco a motor. La Licencia de Navegación es un curso de 1 día sin examen y cubre nuestras tres lanchas. Sin título, reserva la excursión privada con patrón.",
};

// Build SiteNavigationElement schema. Tells Google which subpages are the
// primary navigation candidates for sitelinks under the brand result.
// Mirrors generateSiteNavigationSchema in client/src/utils/seo-config.ts
// (kept inline because the client utils module cannot be imported here).
function buildSiteNavigation(lang: LangCode): object {
  type LangMap = Partial<Record<LangCode, string>>;
  const items: Array<{ key: PageKey; name: LangMap; description: LangMap }> = [
    {
      key: "pricing",
      name: { es: "Precios", en: "Pricing", ca: "Preus", fr: "Tarifs", de: "Preise", nl: "Prijzen", it: "Prezzi", ru: "Цены" },
      description: {
        es: "Tarifas de alquiler por temporada y duración.",
        en: "Seasonal rental rates by duration.",
        ca: "Tarifes de lloguer per temporada i durada.",
        fr: "Tarifs de location saisonniers par durée.",
        de: "Saisonale Mietpreise nach Dauer.",
        nl: "Seizoensgebonden huurtarieven per duur.",
        it: "Tariffe di noleggio stagionali per durata.",
        ru: "Сезонные тарифы аренды по продолжительности.",
      },
    },
    {
      key: "categoryLicenseFree",
      name: { es: "Barcos sin licencia", en: "License-Free Boats", ca: "Barques sense llicència", fr: "Bateaux sans permis", de: "Boote ohne Führerschein", nl: "Boten zonder vaarbewijs", it: "Barche senza patente", ru: "Лодки без лицензии" },
      description: {
        es: "Embarcaciones para conducir sin titulación náutica.",
        en: "Boats you can pilot without a license.",
        ca: "Embarcacions per pilotar sense titulació.",
        fr: "Bateaux pilotables sans permis.",
        de: "Boote ohne Führerschein fahrbar.",
        nl: "Boten te besturen zonder vaarbewijs.",
        it: "Barche pilotabili senza patente.",
        ru: "Лодки, которыми можно управлять без лицензии.",
      },
    },
    {
      key: "categoryLicensed",
      name: { es: "Barcos con licencia", en: "Licensed Boats", ca: "Barques amb llicència", fr: "Bateaux avec permis", de: "Boote mit Führerschein", nl: "Boten met vaarbewijs", it: "Barche con patente", ru: "Лодки с лицензией" },
      description: {
        es: "Embarcaciones potentes con licencia o excursión con capitán.",
        en: "Powerful boats with license or excursion with captain.",
        ca: "Embarcacions potents amb llicència o excursió amb capità.",
        fr: "Bateaux puissants avec permis ou excursion avec capitaine.",
        de: "Leistungsstarke Boote mit Führerschein oder Ausflug mit Kapitän.",
        nl: "Krachtige boten met vaarbewijs of excursie met kapitein.",
        it: "Barche potenti con patente o escursione con capitano.",
        ru: "Мощные лодки с лицензией или экскурсия с капитаном.",
      },
    },
    {
      key: "categoryCaptained",
      name: { es: "Barco con patrón", en: "Boat with Skipper", ca: "Vaixell amb patró", fr: "Bateau avec skipper", de: "Boot mit Skipper", nl: "Boot met schipper", it: "Barca con skipper", ru: "Лодка со шкипером" },
      description: {
        es: "Excursión privada con patrón profesional, sin necesidad de título.",
        en: "Private excursion with a professional skipper, no licence needed.",
        ca: "Excursió privada amb patró professional, sense necessitat de títol.",
        fr: "Excursion privée avec skipper professionnel, sans permis.",
        de: "Private Ausfahrt mit professionellem Skipper, ohne Bootsführerschein.",
        nl: "Privé-excursie met professionele schipper, geen vaarbewijs nodig.",
        it: "Escursione privata con skipper professionista, senza patente.",
        ru: "Частная экскурсия с профессиональным шкипером, лицензия не нужна.",
      },
    },
    {
      key: "navigationLicense",
      name: { es: "Licencia de Navegación", en: "Navigation Licence", ca: "Llicència de Navegació", fr: "Licencia de Navegación", de: "Licencia de Navegación", nl: "Licencia de Navegación", it: "Licencia de Navegación", ru: "Licencia de Navegación" },
      description: {
        es: "El titulín: título náutico de un día y sin examen para pilotar nuestras lanchas.",
        en: "The titulín: a one-day boating licence with no exam to pilot our powerboats.",
        ca: "El titulí: títol nàutic d'un dia i sense examen per pilotar les nostres llanxes.",
        fr: "Le titulín : permis bateau d'un jour, sans examen, pour piloter nos bateaux.",
        de: "Das Titulín: Bootsführerschein an einem Tag ohne Prüfung für unsere Motorboote.",
        nl: "Het titulín: vaarbewijs van één dag zonder examen voor onze motorboten.",
        it: "Il titulín: patente nautica di un giorno, senza esame, per le nostre barche.",
        ru: "Titulín: однодневные права на лодку без экзамена для наших катеров.",
      },
    },
    {
      key: "boatClub",
      name: { es: "Boat Club", en: "Boat Club", ca: "Boat Club", fr: "Boat Club", de: "Boat Club", nl: "Boat Club", it: "Boat Club", ru: "Boat Club" },
      description: {
        es: "Un barco compartido con cuota mensual. Lista de espera abierta.",
        en: "A shared boat with a monthly fee. Waiting list open.",
        ca: "Un vaixell compartit amb quota mensual. Llista d'espera oberta.",
        fr: "Un bateau partagé avec cotisation mensuelle. Liste d'attente ouverte.",
        de: "Ein geteiltes Boot mit Monatsbeitrag. Warteliste offen.",
        nl: "Een gedeelde boot met maandelijkse bijdrage. Wachtlijst open.",
        it: "Una barca condivisa con quota mensile. Lista d'attesa aperta.",
        ru: "Общая лодка с ежемесячным взносом. Список ожидания открыт.",
      },
    },
    {
      key: "routes",
      name: { es: "Rutas", en: "Routes", ca: "Rutes", fr: "Itinéraires", de: "Routen", nl: "Routes", it: "Itinerari", ru: "Маршруты" },
      description: {
        es: "Itinerarios y calas recomendadas desde Blanes.",
        en: "Recommended routes and coves from Blanes.",
        ca: "Itineraris i cales recomanades des de Blanes.",
        fr: "Itinéraires et criques recommandés depuis Blanes.",
        de: "Empfohlene Routen und Buchten ab Blanes.",
        nl: "Aanbevolen routes en baaien vanuit Blanes.",
        it: "Itinerari e calette consigliati da Blanes.",
        ru: "Рекомендуемые маршруты и бухты из Бланеса.",
      },
    },
    {
      key: "faq",
      name: { es: "FAQ", en: "FAQ", ca: "FAQ", fr: "FAQ", de: "FAQ", nl: "FAQ", it: "FAQ", ru: "FAQ" },
      description: {
        es: "Preguntas frecuentes sobre licencias, precios y reservas.",
        en: "Frequently asked questions on licenses, prices and bookings.",
        ca: "Preguntes freqüents sobre llicències, preus i reserves.",
        fr: "Questions fréquentes sur permis, tarifs et réservations.",
        de: "Häufig gestellte Fragen zu Führerschein, Preisen und Buchungen.",
        nl: "Veelgestelde vragen over vaarbewijs, prijzen en boekingen.",
        it: "Domande frequenti su patenti, prezzi e prenotazioni.",
        ru: "Часто задаваемые вопросы о лицензиях, ценах и бронировании.",
      },
    },
    {
      key: "testimonials",
      name: { es: "Testimonios", en: "Testimonials", ca: "Testimonis", fr: "Témoignages", de: "Bewertungen", nl: "Beoordelingen", it: "Recensioni", ru: "Отзывы" },
      description: {
        es: "300+ reseñas reales de clientes en Google.",
        en: "300+ real customer reviews on Google.",
        ca: "300+ ressenyes reals de clients a Google.",
        fr: "300+ avis clients réels sur Google.",
        de: "300+ echte Kundenbewertungen auf Google.",
        nl: "300+ echte klantbeoordelingen op Google.",
        it: "300+ recensioni reali dei clienti su Google.",
        ru: "300+ реальных отзывов клиентов в Google.",
      },
    },
  ];

  return {
    "@type": "ItemList",
    "@id": `${BASE_URL}/#sitenav`,
    name: "Costa Brava Rent a Boat - Site Navigation",
    // RD 1188/2025: from 2026-10-01 the licence-free category is no longer a primary destination.
    itemListElement: items.filter((item) => item.key !== "categoryLicenseFree" || isLicenseFreeEraActive()).map((item, i) => ({
      "@type": "SiteNavigationElement",
      position: i + 1,
      name: item.name[lang] ?? item.name.es,
      description: item.description[lang] ?? item.description.es,
      url: `${BASE_URL}${getLocalizedPath(item.key, lang)}`,
    })),
  };
}

/** Landings whose hero is a <HeroImage>: same basePath as the page passes. Guarded by server/heroPreload.test.ts. */
const LANDING_HERO: Record<string, string> = {
  "/alquiler-barcos-blanes": "/images/locations/hero-blanes",
  "/alquiler-barcos-lloret-de-mar": "/images/locations/hero-lloret-de-mar",
  "/alquiler-barcos-tossa-de-mar": "/images/locations/hero-tossa-de-mar",
  "/alquiler-barcos-malgrat-de-mar": "/images/locations/hero-malgrat-de-mar",
  "/alquiler-barcos-santa-susanna": "/images/locations/hero-santa-susanna",
  "/alquiler-barcos-calella": "/images/locations/hero-calella",
  "/alquiler-barcos-pineda-de-mar": "/images/locations/hero-pineda-de-mar",
  "/alquiler-barcos-cerca-barcelona": "/images/locations/hero-blanes",
  "/barcos-con-licencia": "/images/locations/hero-tossa-de-mar",
  "/alquiler-barco-con-patron": "/images/locations/hero-blanes",
};

/**
 * One preload per <source> of HeroImage, chosen by `media` like the <picture> does. An imagesrcset with widths would
 * choose by pixel density and make a phone fetch the desktop photo on top of its own.
 */
function landingHeroPreload(metaKey: string): LcpPreload[] | undefined {
  const base = LANDING_HERO[metaKey];
  if (!base) return undefined;
  return [
    { href: `${base}-mobile.avif`, imageType: "image/avif", media: "(max-width: 767px)" },
    { href: `${base}.avif`, imageType: "image/avif", media: "(min-width: 768px)" },
  ];
}

interface LcpPreload {
  // MUST match the `src` of the real LCP <img>, otherwise the browser fetches
  // the image twice (once for the preload, once for the img). Type and media,
  // if provided, must also match the eventual <img>/<picture> selection.
  href: string;
  imageType?: string;
  media?: string;
}

interface ResolvedPage {
  meta: SEOMeta;
  jsonLd?: object;
  availableLanguages?: readonly string[];
  // True when this page/lang combo has real translated content (only relevant for
  // dynamic content like blog posts). When false on a non-ES non-home route, the
  // caller applies noindex+canonical-to-ES to avoid duplicate-content penalties.
  hasTranslation?: boolean;
  // Present when the resource was authored natively in a non-Spanish language.
  // Inverts the default ES-canonical logic: native lang becomes canonical and
  // indexable, every other locale (including ES) gets noindex + canonical→native.
  nativeOverride?: NativeLanguageOverride;
  // LCP hero image to preload. Non-home routes strip the home hero preload but
  // don't emit a replacement by default, which leaves the LCP image undiscovered
  // until React hydrates (Lighthouse mobile 2026-04-21: ~7s resource load delay
  // on boat + blog detail pages). When this field is set, injectMeta emits a
  // <link rel="preload" as="image" fetchpriority="high"> that mirrors the eventual
  // <img> src so the browser can start the fetch in parallel with JS evaluation.
  lcpPreload?: LcpPreload;
  // SSR body fallback HTML — injected inside <div id="root"> so that crawlers
  // (Googlebot's Live Test, Bingbot, social previewers) get visible semantic
  // content even before React hydrates. Removed by main.tsx before hydration
  // to avoid mismatch warnings. Fix for boat detail pages that Google's URL
  // Inspection rejected with "indexing problems detected during live test"
  // because the page was 100% client-rendered with empty body.
  bodyFallback?: string;
  // Home only: pre-React hero paint (see buildHomeHeroShell), injected before the fallback in #root.
  heroShell?: string;
  // Force noindex regardless of translation status (e.g. a boat no longer offered).
  noindex?: boolean;
  // Suppress hreflang emission. Used by lang-agnostic root-level pages like
  // /ai-citations where switchLanguagePath would otherwise emit alternates
  // pointing at the homepages (there is no /:lang variant of the page).
  suppressHreflang?: boolean;
}

// Hero image preload aliases. Most boat ids resolve via resolveBoatImagePath;
// aliases like "remus-450-ii" (same underlying asset as "remus-450") live here
// so the LCP preload still fires for legacy/duplicate ids in the DB.
const BOAT_HERO_PRELOAD_ALIASES: Record<string, string> = {
  "remus-450-ii": "remus-450",
};

// Decide whether a given (pathname, lang) combo should be served with
// robots=noindex and canonical pointing to the ES equivalent. ES is always
// indexable. Home routes of every lang are fully i18n-covered (all UI strings
// come from client/src/i18n/<lang>.ts). Blog posts opt in via titleByLang[lang].
// Everything else (boats, destinations, locations, activities, categories,
// faq, legal, etc.) falls back to ES content from the DB, so we noindex them
// in non-ES langs and canonicalize to the ES equivalent.
//
// When `nativeOverride` is set, the normal ES-as-canonical rule is inverted:
// the native language is canonical and indexable, other locales noindex and
// canonicalize to the native URL (except any listed in `alsoIndexable`, which
// index themselves but still canonicalize to the native version).
function computeTranslationIndex(
  pathname: string,
  lang: LangCode,
  hasTranslation: boolean = false,
  nativeOverride?: NativeLanguageOverride,
): { noindex: boolean; canonicalOverride?: string } {
  if (nativeOverride) {
    const indexable = new Set<LangCode>([
      nativeOverride.nativeLang,
      ...(nativeOverride.alsoIndexable ?? []),
    ]);
    // The native URL is its own canonical; no override needed.
    if (lang === nativeOverride.nativeLang) return { noindex: false };
    const canonicalOverride = switchLanguagePath(pathname, nativeOverride.nativeLang);
    // Additional indexable locales: index, but canonicalize to the native URL so
    // Google consolidates signals on the single authoritative version.
    if (indexable.has(lang)) return { noindex: false, canonicalOverride };
    // Every other locale (including ES) gets noindex + canonical→native.
    return { noindex: true, canonicalOverride };
  }

  if (lang === "es") return { noindex: false };
  const isHome = pathname === "/" || /^\/[a-z]{2}\/?$/.test(pathname);
  if (isHome) return { noindex: false };
  if (hasTranslation) return { noindex: false };
  // Static pages whose UI is fully translated in i18n (location pages after
  // Round 3 PR C) opt into indexability via translatedStaticPaths.ts — no DB
  // row required. Route-to-metaKey resolution: strip the lang prefix.
  const { metaKey } = pathToStaticMetaKey(pathname);
  if (hasStaticTranslation(metaKey, lang)) return { noindex: false };
  return {
    noindex: true,
    canonicalOverride: localizedAlternatePath(pathname, "es"),
  };
}

// Convert a /:lang/:slug path to the STATIC_META key (Spanish path) for lookup.
// This avoids re-keying the massive STATIC_META object while supporting i18n subdirectory URLs.
function pathToStaticMetaKey(pathname: string): { metaKey: string; lang: LangCode } {
  const parts = pathname.split("/").filter(Boolean);

  // Root path: /
  if (parts.length === 0) return { metaKey: "/", lang: "es" };

  // Check if first segment is a valid language code
  const lang = isValidLang(parts[0]) ? parts[0] as LangCode : "es";

  // /:lang (home page)
  if (parts.length === 1 && isValidLang(parts[0])) {
    return { metaKey: "/", lang };
  }

  // For paths without a lang prefix (legacy), treat the whole path as the key
  if (!isValidLang(parts[0])) {
    return { metaKey: pathname, lang: "es" };
  }

  const slug = parts[1];

  // School hub: only the exact language/slug pair maps to its meta. Any other pair
  // (/de/escuela-nautica-blanes) gets a key that matches nothing, so resolveMeta returns null and the
  // request is a 404 instead of the ES copy served with a 200 under a language that has no hub.
  if (isSchoolHubSlug(slug)) {
    return { metaKey: getSchoolHubPath(lang) === `/${parts.join("/")}` ? SCHOOL_HUB_META_KEY : "/__school-hub-unavailable__", lang };
  }

  const resolved = resolveSlug(slug);
  if (resolved) {
    const esSlug = getSlugForPage(resolved.pageKey as PageKey, "es");
    const metaKey = esSlug ? `/${esSlug}` : "/";
    const params = parts.slice(2).join("/");
    return { metaKey: params ? `${metaKey}/${params}` : metaKey, lang };
  }

  // Programmatic matrix slugs (occasion × location) live outside ROUTE_SLUGS;
  // normalize any localized matrix slug to its ES metaKey, mirroring the
  // resolveSlug branch above. matrixSlugCollisions guarantees no shadowing.
  if (OCCASION_MATRIX_ENABLED && parts.length === 2) {
    const matrixCombo = resolveMatrixSlug(slug);
    if (matrixCombo) {
      return { metaKey: `/${matrixSlug(matrixCombo.occasion.id, matrixCombo.locationKey, "es")}`, lang };
    }
  }

  // Fallback: use slug as-is (may match old STATIC_META keys like /privacy-policy)
  return { metaKey: `/${parts.slice(1).join("/")}`, lang };
}

// Like switchLanguagePath, but understands matrix slugs (whose localized form
// is NOT in ROUTE_SLUGS — e.g. /de/schnorcheln-blanes ↔ /fr/snorkeling-blanes).
// Used for hreflang alternates and canonical overrides so matrix pages don't
// emit same-slug alternates that 404 in other languages.
function localizedAlternatePath(pathname: string, targetLang: LangCode): string {
  if (OCCASION_MATRIX_ENABLED) {
    const parts = pathname.split("/").filter(Boolean);
    if (parts.length === 2 && isValidLang(parts[0])) {
      const combo = resolveMatrixSlug(parts[1]);
      if (combo) return matrixPath(combo.occasion.id, combo.locationKey, targetLang);
    }
  }
  return switchLanguagePath(pathname, targetLang);
}

// Light Markdown to HTML for the destination sheets and the blog posts (their content only uses #/##/###
// headings, bullet and numbered lists, bold, [text](url) links and plain paragraphs). Every "#" becomes an <h2>:
// the page already has its own <h1> (the destination or post title), so the body never carries a second one.
// `linkHref` maps a Markdown link target to the href to emit (null = keep only the text); without it links are
// rendered as plain text, which is how the destination sheets (no links in their content) have always behaved.
function markdownToHtml(md: string, linkHref?: (href: string) => string | null): string {
  const emphasis = (t: string) =>
    esc(t).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/(^|[\s(])\*([^*\s][^*]*?)\*(?=[\s).,;:!?]|$)/g, "$1<em>$2</em>");
  const inline = (t: string): string => {
    if (!linkHref) return emphasis(t.replace(/\[([^\]]+)\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g, "$1"));
    let html = "";
    let last = 0;
    for (const m of t.matchAll(/\[([^\]]+)\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g)) {
      html += emphasis(t.slice(last, m.index));
      const href = linkHref(m[2]);
      html += href ? `<a href="${esc(href)}">${emphasis(m[1])}</a>` : emphasis(m[1]);
      last = (m.index ?? 0) + m[0].length;
    }
    return html + emphasis(t.slice(last));
  };
  const out: string[] = [];
  let list: "ul" | "ol" | null = null;
  const close = () => {
    if (list) out.push(`</${list}>`);
    list = null;
  };
  for (const raw of md.split("\n")) {
    const line = raw.trim();
    if (!line) { close(); continue; }
    if (/^(-{3,}|\*{3,}|_{3,})$/.test(line)) { close(); continue; }
    const heading = line.match(/^(#{1,4})\s+(.*)$/);
    const item = line.match(/^(?:[-*]\s+|(\d+)\.\s+)(.*)$/);
    if (heading) {
      close();
      const tag = heading[1].length >= 3 ? "h3" : "h2";
      out.push(`<${tag}>${inline(heading[2])}</${tag}>`);
    } else if (item) {
      const kind = item[1] ? "ol" : "ul";
      if (list !== kind) { close(); out.push(`<${kind}>`); list = kind; }
      out.push(`<li>${inline(item[2])}</li>`);
    } else {
      close();
      out.push(`<p>${inline(line.replace(/^>\s?/, ""))}</p>`);
    }
  }
  close();
  return out.join("\n");
}
const destinationMarkdownToHtml = (md: string): string => markdownToHtml(md);

const bulletsHtml = (items: readonly string[]): string =>
  items.length ? `<ul>\n${items.map((i) => `  <li>${esc(i)}</li>`).join("\n")}\n</ul>` : "";

// ---------------------------------------------------------------------------
// SSR bodies of static pages whose copy already lives in i18n (or client/src/data). Production has no prerender,
// so these are the only text a crawler without JS reads; they use ONLY the keys the page itself renders, so the
// 8 languages come for free and SSR cannot drift from what hydration shows.
// ---------------------------------------------------------------------------

/** /rutas, and /destinos (the same component): intro, the 5 routes, the sea guide and the links. */
function routesBodyHtml(lang: LangCode): string {
  const rt = (I18N_BY_LANG[lang] ?? i18nEs).routes;
  const g = rt.guide ?? i18nEs.routes.guide!;
  const cards = boatRoutes.map((r) => {
    const d = r.descriptions[lang] ?? r.descriptions.es;
    return [`<h2>${esc(d.name)}</h2>`, `<p>${esc(d.description)} (${esc(r.distance)}, ${esc(r.estimatedTime)})</p>`, bulletsHtml(d.highlights)]
      .filter(Boolean)
      .join("\n");
  });
  const guide = (
    [[g.geographyTitle, g.geographyBody], [g.seaTitle, g.seaBody], [g.calasTitle, g.calasBody], [g.seasonTitle, g.seasonBody]] as Array<[string, string]>
  ).map(([title, body]) => `<h3>${esc(title)}</h3>\n${markdownToHtml(body)}`);
  const more = (
    [["locationLloret", rt.lloretTitle, rt.lloretDesc], ["locationTossa", rt.tossaTitle, rt.tossaDesc], ["pricing", rt.pricesTitle, rt.pricesDesc]] as Array<[PageKey, string, string]>
  ).map(([key, title, desc]) => `  <li><a href="${esc(getLocalizedPath(key, lang))}">${esc(title)}</a>: ${esc(desc)}</li>`);
  return [
    `<h1>${esc(rt.title)}</h1>`,
    `<p>${esc(rt.subtitle)}</p>`,
    `<p>${esc(rt.introText)} <a href="${esc(getLocalizedPath("home", lang))}#fleet">${esc(rt.introFleetLink)}</a> ${esc(rt.introSuffix)}</p>`,
    ...cards,
    `<h2>${esc(g.heading)}</h2>`,
    ...guide,
    `<ul>\n${more.join("\n")}\n</ul>`,
  ].join("\n");
}

/** /sobre-nosotros: the page's own dictionary (client/src/data/aboutCopy.ts), post-era copy once the era is over. */
function aboutBodyHtml(lang: LangCode): string {
  const txt = isLicenseFreeEraActive() ? aboutCopy[lang] : { ...aboutCopy[lang], ...aboutCopyPostEra[lang] };
  const why: Array<[string, string]> = [
    [txt.whySafety, txt.whySafetyDesc],
    [txt.whyLanguages, txt.whyLanguagesDesc],
    [txt.whyTransparency, txt.whyTransparencyDesc],
    [txt.whyExperience, txt.whyExperienceDesc],
    [txt.whyReviews, txt.whyReviewsDesc],
    [txt.whyLocal, txt.whyLocalDesc],
  ];
  const fleet: Array<[string, string]> = [
    [txt.fleetLicenseFree, txt.fleetLicenseFreeDesc],
    [txt.fleetLicensed, txt.fleetLicensedDesc],
    [txt.fleetExcursion, txt.fleetExcursionDesc],
  ];
  return [
    `<h1>${esc(txt.heroHeading)}</h1>`,
    `<p>${esc(txt.heroSubheading)}</p>`,
    `<h2>${esc(txt.whoWeAreTitle)}</h2>`,
    `<p>${esc(txt.whoWeAreP1)}</p>`,
    `<p>${esc(txt.whoWeAreP2)}</p>`,
    `<p>${esc(txt.whoWeAreP3)}</p>`,
    `<h2>${esc(txt.fleetTitle)}</h2>`,
    `<p>${esc(txt.fleetIntro)}</p>`,
    ...fleet.map(([title, desc]) => `<h3>${esc(title)}</h3>\n<p>${esc(desc)}</p>`),
    `<p>${esc(txt.fleetIncluded)}</p>`,
    `<h2>${esc(txt.whyTitle)}</h2>`,
    ...why.map(([title, desc]) => `<h3>${esc(title)}</h3>\n<p>${esc(desc)}</p>`),
    `<h2>${esc(txt.locationTitle)}</h2>`,
    `<p>${esc(txt.locationP1)}</p>`,
    `<p>${esc(txt.locationP2)}</p>`,
    bulletsHtml([txt.locationAddress, txt.locationCoords, txt.locationSeason, txt.locationHours]),
    `<h2>${esc(txt.contactTitle)}</h2>`,
    `<p>${esc(txt.contactP1)}</p>`,
    `<p><a href="tel:+34611500372">+34 611 500 372</a> · <a href="https://wa.me/34611500372">${esc(txt.ctaWhatsApp)}</a></p>`,
    `<h2>${esc(txt.ctaHeading)}</h2>`,
    `<p>${esc(txt.ctaText)}</p>`,
    internalLinksHtml(lang, ["home", "licensed", "captained", "pricing", "blanes"]),
  ].filter(Boolean).join("\n");
}


// ---------------------------------------------------------------------------
// Full native body of a locality landing (Lloret, Costa Brava, satellite towns): every block of the page, its FAQ
// and the money links, from the same t.locationPages.<town> keys the page renders ({var} resolved like Blanes).
// ---------------------------------------------------------------------------
type TownPair = [string | undefined, string | undefined];
interface TownBlock {
  title?: string;
  intro?: Array<string | undefined>;
  pairs?: TownPair[];
  list?: Array<string | undefined>;
}
interface TownBodySpec {
  heading: string;
  summary: string;
  blocks: TownBlock[];
  faqItems?: Array<{ question: string; answer: string }>;
  cta?: string;
  links: InternalLinkKey[];
}

function townFullBodyHtml(lang: LangCode, vars: FaqVars, spec: TownBodySpec): string {
  const sub = (txt: string | undefined): string => (txt ? substituteFaqVars(txt, vars).replace(/<[^>]+>/g, "") : "");
  const blocks = spec.blocks
    .map((b) => {
      const parts = [
        ...(b.intro ?? []).map(sub).filter((x) => x && x !== sub(spec.summary)).map((x) => `<p>${esc(x)}</p>`),
        ...(b.pairs ?? [])
          .map(([title, desc]): string => (title && desc ? `<h3>${esc(sub(title))}</h3>\n<p>${esc(sub(desc))}</p>` : ""))
          .filter(Boolean),
      ];
      const list = (b.list ?? []).map(sub).filter(Boolean);
      if (list.length) parts.push(bulletsHtml(list));
      if (!parts.length) return "";
      return b.title ? `<h2>${esc(sub(b.title))}</h2>\n${parts.join("\n")}` : parts.join("\n");
    })
    .filter(Boolean);
  const faqTitle = (I18N_BY_LANG[lang] ?? i18nEs).faq?.title;
  const faq = spec.faqItems?.length
    ? [`<h2>${esc(faqTitle ?? "")}</h2>`, ...spec.faqItems.map((f) => `<h3>${esc(sub(f.question))}</h3>\n<p>${esc(sub(f.answer))}</p>`)].join("\n")
    : "";
  return [
    `<h1>${esc(sub(spec.heading))}</h1>`,
    `<p>${esc(sub(spec.summary))}</p>`,
    internalLinksHtml(lang, spec.links),
    ...blocks,
    faq,
    spec.cta ? `<p><a href="https://wa.me/34611500372">${esc(sub(spec.cta))}</a></p>` : "",
  ]
    .filter(Boolean)
    .join("\n");
}

// Money links of a locality landing (Tossa last, never the retired licence-free category).
const TOWN_LINKS: InternalLinkKey[] = ["licensed", "captained", "titulin", "pricing", "blanes", "lloret", "tossa"];

type TownSections = Record<string, string | undefined>;
const pairsOf = (s: TownSections, keys: string[], descSuffix = "Desc"): TownPair[] => keys.map((k) => [s[k], s[`${k}${descSuffix}`]]);

/** Malgrat / Santa Susanna / Calella: the older satellite template. */
const townBlocksA = (s: TownSections): TownBlock[] => [
  { title: s.whyRentTitle, pairs: pairsOf(s, ["closestPort", "varietyBoats", "fuelIncluded", "noExperience"]) },
  { title: s.townAttractionsTitle, pairs: pairsOf(s, ["attraction1", "attraction2", "attraction3"]) },
  { title: s.howToGetTitle, pairs: pairsOf(s, ["byCar", "byTaxi", "byPublicTransport", "parkingAtBlanes"]) },
  { title: s.boatDestinationsTitle, intro: [s.boatDestinationsDesc] },
  { title: s.ctaTitle, intro: [s.ctaDescription] },
];

/** Tordera / Palafolls / Pineda: the newer satellite template (cards with their own Title/Desc keys). */
const townBlocksB = (s: TownSections): TownBlock[] => [
  { title: s.whyTitle, pairs: [1, 2, 3, 4].map((n): TownPair => [s[`whyCard${n}Title`], s[`whyCard${n}Desc`]]) },
  { title: s.townTitle, intro: [s.townIntro], pairs: [1, 2, 3].map((n): TownPair => [s[`townCard${n}Title`], s[`townCard${n}Desc`]]) },
  {
    title: s.howTitle,
    pairs: ["howCar", "howTaxi", "howTransport", "howParking"].map((k): TownPair => [s[`${k}Title`], s[`${k}Desc`]]),
  },
  { title: s.destsTitle, intro: [s.destsIntro], list: [s.destLloret, s.destTossa, s.destBlanes] },
  {
    title: s.pricingTitle,
    intro: [s.pricingIntro],
    pairs: [
      [s.pricingNoLicTitle, [s.pricingNoLicFrom, s.pricingNoLicCapacity].filter(Boolean).join(". ")],
      [s.pricingLicTitle, [s.pricingLicFrom, s.pricingLicEngines, s.pricingLicCapacity].filter(Boolean).join(". ")],
    ],
  },
  { title: s.ctaTitle, intro: [s.ctaDesc] },
];

const lloretBlocks = (s: TownSections): TownBlock[] => [
  { title: s.whyLloretTitle, pairs: pairsOf(s, ["uniquePerspective", "spectacularBeaches", "vibrantAtmosphere", "easyAccess"]) },
  {
    title: s.beachesTitle,
    pairs: ["playaLloret", "calaBoadella", "santaCristina"].map((k): TownPair => [s[k] && s[`${k}Sub`] ? `${s[k]} (${s[`${k}Sub`]})` : s[k], s[`${k}Desc`]]),
  },
  { title: s.whatToDoTitle, list: [s.entertainment, s.nightlife, s.restaurantsSea, s.waterSports] },
  { title: s.pointsOfInterest, list: [s.santaClotildeMirador, s.mujerMarinera, s.castilloSantJoan, s.jardinesSantaClotilde, s.sportsMarina] },
  { title: s.navigationTipsTitle, pairs: pairsOf(s, ["recommendedRoute", "bestTimes", "whereToAnchor", "safety"]) },
  { title: s.ctaTitle, intro: [s.ctaDescription] },
];

const costaBravaBlocks = (s: TownSections): TownBlock[] => [
  { intro: [s.introP1, s.introP2, s.introP3] },
  { title: s.whyChooseTitle, pairs: [["covesTitle", "covesDesc"], ["calmWatersTitle", "calmWatersDesc"], ["accessibleTitle", "accessibleDesc"], ["allLevelsTitle", "allLevelsDesc"]].map(([a, b]): TownPair => [s[a], s[b]]) },
  { title: s.navigationGuideTitle, pairs: pairsOf(s, ["routeBlanesLloret", "routeBlanesTossa", "routeBlaneSantFeliu", "routeBlaneCalaBrava"]) },
  {
    title: s.boatTypesTitle,
    pairs: [
      [s.noLicenseTitle, [s.noLicensePower, s.noLicenseCapacity, s.noLicenseNavigation, s.noLicenseFuel, s.noLicensePrice, s.noLicenseDesc].filter(Boolean).join(". ")],
      [s.licensedTitle, [s.licensedPower, s.licensedCapacity, s.licensedNavigation, s.licensedFuel, s.licensedPrice, s.licensedDesc].filter(Boolean).join(". ")],
    ],
  },
  {
    title: s.bestCovesTitle,
    pairs: ["calaBrava", "calaSantFrancesc", "calaTreumal", "calaBBoadella", "platjaPalomera"].map((k): TownPair => [s[`${k}Name`], s[`${k}Desc`]]),
  },
  { title: s.ctaTitle, intro: [s.ctaDescription] },
];

/** /garantias: t.garantiasPage as the page renders it (weather, criteria, reduced deposit, not an insurance). */
function garantiasBodyHtml(lang: LangCode): string {
  const g = (I18N_BY_LANG[lang] ?? i18nEs).garantiasPage ?? i18nEs.garantiasPage!;
  return [
    `<h1>${esc(g.heroTitle)}</h1>`,
    `<p>${esc(g.heroSubtitle)}</p>`,
    `<h2>${esc(g.weatherTitle)}</h2>`,
    `<h3>${esc(g.withoutLabel)}</h3>\n<p>${esc(g.withoutBody)}</p>`,
    `<h3>${esc(g.withLabel)}</h3>\n<p>${esc(g.withBody)}</p>`,
    `<h2>${esc(g.criteriaTitle)}</h2>`,
    bulletsHtml(g.criteria),
    `<h2>${esc(g.depositTitle)}</h2>`,
    `<p>${esc(g.depositBody)}</p>`,
    `<p>${esc(g.notInsurance)}</p>`,
    `<h2>${esc(g.ctaTitle)}</h2>`,
    `<p><a href="${esc(getLocalizedPath("condicionesGenerales", lang))}">${esc(g.conditionsLink)}</a></p>`,
    internalLinksHtml(lang, ["home", "licensed", "captained", "pricing", "blanes"]),
  ]
    .filter(Boolean)
    .join("\n");
}

type LegalKey = "privacy" | "terms" | "cookies" | "legalNotice" | "accessibility";
// STATIC_META key -> t.legalPages key. condiciones-generales is not here: its text is not in i18n.
const LEGAL_PAGE_KEYS: Readonly<Record<string, LegalKey>> = {
  "/politica-privacidad": "privacy",
  "/terminos-condiciones": "terms",
  "/politica-cookies": "cookies",
  "/aviso-legal": "legalNotice",
  "/accesibilidad": "accessibility",
};

/** The five legal texts live in t.legalPages.<key>.sections; LegalPageLayout renders them as h2 + paragraphs/bullets. */
function legalBodyHtml(lang: LangCode, key: LegalKey): string {
  const lp = ((I18N_BY_LANG[lang] ?? i18nEs).legalPages ?? i18nEs.legalPages!)[key];
  return [
    `<h1>${esc(lp.heroTitle)}</h1>`,
    `<p>${esc(lp.lastUpdated)}</p>`,
    // {schoolEmail} is filled by privacy-policy.tsx on the client; the SSR body must carry the real address too.
    ...lp.sections.map((sec: { title: string; body: string }) => `<h2>${esc(sec.title)}</h2>\n${markdownToHtml(sec.body.replaceAll("{schoolEmail}", SCHOOL_MAILBOX))}`),
  ].join("\n");
}

/**
 * A DB lookup for a boat, post or destination FAILED (as opposed to "not found"). serveWithSEO answers 503 +
 * Retry-After: a transient DB error must not turn a live URL into a 404 (de-indexes it) or into the SPA shell
 * with the home's title (a soft 404 with a wrong canonical).
 */
export class SeoLookupError extends Error {}

// Minimal boat shape the two category landings read. The DB row satisfies it; with the DB down the same shape
// is built from the static catalogue, so the page degrades like home and Blanes (static figures) instead of
// serving a blank shell with the home's title.
interface LandingBoat {
  id: string;
  name: string;
  capacity: number;
  isActive: boolean;
  requiresLicense: boolean;
  pricing: { [season: string]: { prices?: { [duration: string]: number } } } | null;
}

function catalogLandingBoats(): LandingBoat[] {
  return Object.values(BOAT_DATA)
    .filter((b) => !BASELINE_INACTIVE_BOAT_IDS.includes(b.id))
    .map((b) => ({
      id: b.id,
      name: b.name,
      capacity: parseInt(b.specifications.capacity, 10) || 0,
      isActive: true,
      requiresLicense: boatDataRequiresLicense(b),
      pricing: b.pricing,
    }));
}

async function loadLandingBoats(): Promise<LandingBoat[]> {
  try {
    return await storage.getAllBoats();
  } catch (err) {
    logger.warn("seo: getAllBoats failed, category landing uses the static catalogue", { error: err instanceof Error ? err.message : String(err) });
    return catalogLandingBoats();
  }
}

async function resolveMeta(pathname: string, lang: LangCode): Promise<ResolvedPage | null> {
  // Resolve the STATIC_META key from the i18n path
  const { metaKey } = pathToStaticMetaKey(pathname);

  // 1. Static page lookup
  const pageMeta = STATIC_META[metaKey];
  if (pageMeta) {
    const baseMeta = pageMeta[lang] || pageMeta["es"];
    if (!baseMeta) return null;
    // RD 1188/2025: from 2026-10-01 the titles that promised "sin licencia" tell the truth.
    // Same map as the client's seo-config, so SSR and hydration never diverge.
    const meta = postEraMeta(metaKey, lang, baseMeta);
    // hreflang only for the locales that are indexable (same rule as computeTranslationIndex and the sitemaps):
    // pointing alternates at noindex pages whose canonical is the Spanish URL is a contradiction Google ignores.
    const availableLanguages = (Object.keys(pageMeta) as LangCode[]).filter(
      (l) => metaKey === "/" || l === "es" || hasStaticTranslation(metaKey, l),
    );

    // Helper: build a BreadcrumbList schema for any page (with @id for entity linking)
    const buildBreadcrumb = (items: Array<{ name: string; url: string }>) => ({
      "@type": "BreadcrumbList",
      "@id": `${BASE_URL}${metaKey}#breadcrumb`,
      itemListElement: items.map((item, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: item.name,
        item: item.url,
      })),
    });

    const isEn = lang === "en";
    const homeCrumb = { name: isEn ? "Home" : "Inicio", url: BASE_URL };

    // SSR body fallback helper for location pages — gives non-JS AI crawlers
    // the citable facts (name, summary, top attractions, CTA) before hydration.
    // Defined once here so every if/else if branch in this scope can reuse it.
    const buildLocationBodyFallback = (
      heading: string,
      summary: string,
      bullets: string[],
      ctaLabel: string,
      linksHtml = "",
    ): string => `
<h1>${esc(heading)}</h1>
<p>${esc(summary)}</p>${linksHtml ? `\n${linksHtml}` : ""}${bullets.length ? `\n<ul>\n${bullets.map((b) => `  <li>${esc(b)}</li>`).join("\n")}\n</ul>` : ""}
<p><a href="https://wa.me/34611500372">${esc(ctaLabel)}</a></p>
    `.trim();

    // Satellite towns: each title/description pair the page already shows becomes an h2 + p,
    // then the four money links (licensed, captained, pricing, Blanes) in the page language.
    const buildTownBody = (
      heading: string,
      summary: string,
      sections: Array<[string | undefined, string | undefined]>,
      ctaLabel: string,
    ): string => `
<h1>${esc(heading)}</h1>
<p>${esc(summary)}</p>
${sections.filter((p) => p[0] && p[1]).map((p) => `<h2>${esc(p[0])}</h2>\n<p>${esc(p[1])}</p>`).join("\n")}
${internalLinksHtml(lang, ["licensed", "captained", "pricing", "blanes"])}
<p><a href="https://wa.me/34611500372">${esc(ctaLabel)}</a></p>
    `.trim();

    // Structured SSR pieces for the category pages: h2 sections, plain lists, FAQ as h3 + p.
    const ulHtml = (items: string[]): string => `<ul>\n${items.map((i) => `  <li>${esc(i)}</li>`).join("\n")}\n</ul>`;
    const olHtml = (items: string[]): string => `<ol>\n${items.map((i) => `  <li>${esc(i)}</li>`).join("\n")}\n</ol>`;
    const faqSectionHtml = (title: string, pairs: Array<[string, string]>): string =>
      `<h2>${esc(title)}</h2>\n${pairs.map(([q, a]) => `<h3>${esc(q)}</h3>\n<p>${esc(a)}</p>`).join("\n")}`;

    // Activity/occasion landings: the 4 benefit blocks the page shows + its FAQ as h2/h3 + the money links, so a
    // crawler without JS reads the answers that the FAQPage JSON-LD already declares.
    const activityBody = (
      heading: string,
      summary: string,
      bullets: string[],
      ctaLabel: string,
      faqTitle: string | undefined,
      faqItems: Array<{ question: string; answer: string }> | undefined,
    ): string =>
      [
        buildLocationBodyFallback(heading, summary, bullets, ctaLabel, internalLinksHtml(lang, ["licensed", "captained", "pricing", "blanes"])),
        faqItems?.length ? faqSectionHtml(faqTitle ?? "", faqItems.map((f): [string, string] => [f.question, f.answer])) : "",
      ]
        .filter(Boolean)
        .join("\n");

    // Locality landings: the full native body once townBodiesLive() (shared/constants.ts), the short one before.
    const townBody = async (spec: TownBodySpec, legacy: string): Promise<string> =>
      townBodiesLive() ? townFullBodyHtml(lang, await loadFaqVars(), spec) : legacy;

    // Live FAQ/price variables ({licBaja2h}...) for SSR copy; static catalog figures when the DB is down.
    const loadFaqVars = async (): Promise<FaqVars> => {
      try {
        return computeFaqVars(await storage.getAllBoats());
      } catch {
        return computeFaqVars(undefined);
      }
    };
    const plainText = (html: string): string => html.replace(/<[^>]+>/g, "");

    // Oficina de reservas en Lloret (Coast Rent, Centro Comercial Carabela, desde el 1-feb-2027).
    // Misma frase que CoastrentOfficeNote.tsx, para los crawlers sin JS: dice siempre que los
    // barcos salen de Blanes. El gating por fecha es carabelaOpen().
    const coastrentOfficeHtml = (surface: CoastrentSurface): string => {
      const co = (I18N_BY_LANG[lang] ?? i18nEs).coastrentOffice;
      return `<p><strong>${esc(co.title)}:</strong> <a href="${coastrentUrl("home", lang, surface)}">${esc(CARABELA.shortLabel)}</a> (${esc(carabelaOpen() ? co.open : co.opensOn)}). ${esc(co.departures)}</p>`;
    };

    // For home page: add rich JSON-LD graph with all schemas
    // NOTE: Google will NOT show star snippets for self-reviewed LocalBusiness schemas.
    // Stars can only appear on Product schemas (boat detail pages). The AggregateRating
    // here is kept for general structured data quality, not for SERP star snippets.
    if (metaKey === "/") {
      const aggregateRating = buildAggregateRating();
      const localBusiness = {
        "@type": "LocalBusiness",
        "@id": `${BASE_URL}/#organization`,
        name: "Costa Brava Rent a Boat Blanes",
        legalName: "DAMAR COSTA BRAVA S.L.",
        alternateName: [
          "Costa Brava Rent a Boat",
          "Costa Brava Rent a Boat Blanes",
          "Alquiler de Barcos Costa Brava",
          "CBRaB",
        ],
        description: lang !== "es" ? meta.description : "Alquiler de embarcaciones con titulación en Blanes, Costa Brava. Puerto de Blanes. 9 embarcaciones para 4-7 personas. Basta la Licencia de Navegación y verificamos títulos extranjeros online; también barco con patrón, sin titulación. Desde el 1 de octubre de 2026 (RD 1188/2025) para pilotar un barco a motor de alquiler hace falta título náutico.",
        url: BASE_URL,
        telephone: "+34611500372",
        email: "info@costabravarentaboat.com",
        address: {
          "@type": "PostalAddress",
          streetAddress: BUSINESS_STREET,
          addressLocality: "Blanes",
          addressRegion: "Girona",
          postalCode: "17300",
          addressCountry: "ES",
        },
        geo: { "@type": "GeoCoordinates", latitude: 41.6722504, longitude: 2.7978625 },
        containedInPlace: GEO_HIERARCHY,
        areaServed: [
          {
            "@type": "GeoShape",
            box: "41.60 2.65 41.75 2.95",
          },
          {
            "@type": "GeoCircle",
            geoMidpoint: { "@type": "GeoCoordinates", latitude: 41.6722504, longitude: 2.7978625 },
            geoRadius: "50000",
          },
        ],
        openingHoursSpecification: [{
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],
          opens: "09:00",
          closes: "20:00",
          validFrom: `${SEASON_YEAR}-04-01`,
          validThrough: `${SEASON_YEAR}-10-31`,
        }],
        priceRange: `${getSegmentPriceRange("fleet").low}-${getSegmentPriceRange("fleet").high} EUR`,
        paymentAccepted: ["Cash", "Credit Card", "Debit Card"],
        currenciesAccepted: "EUR",
        aggregateRating,
        // No `review` array on the home: the 5 Google reviews were never rendered on this page
        // (ReviewsSection only mounts on the jet ski pages), and Google ignores self-served
        // LocalBusiness reviews for stars anyway. The visible rating chip backs aggregateRating.
        hasMap: GBP_PROFILE_URL,
        image: `${BASE_URL}/og-image.webp`,
        logo: `${BASE_URL}/og-image.webp`,
        // Knowledge graph signal — entities this business has expertise on.
        // AI agents use knowsAbout to route topical queries to authoritative
        // sources. More entities = wider topical authority fingerprint.
        knowsAbout: [
          // Destinos geográficos
          "Costa Brava", "Blanes", "Lloret de Mar", "Tossa de Mar",
          "Sant Feliu de Guíxols", "Playa de Fenals", "Port de Blanes",
          "Maresme", "Costa Brava Sur",
          // Calas específicas
          "Sa Palomera", "Sa Forcanera", "Cala Sant Francesc", "Cala de s'Agulla",
          "Cala Treumal", "Platja de Santa Cristina", "Cala Sa Boadella",
          "Cala Bona", "Cala Canyelles",
          // Terminología y regulación náutica
          "Licencia de Navegación (LN)", "Licencia de Navegación Básica (LNB)", "PER (Patrón de Embarcaciones de Recreo)",
          "PNB (Patrón de Navegación Básica)", "Límite 2 millas náuticas",
          "Navegación a 5 nudos", "Matrícula lista 6ª", "Título náutico",
          // Actividades / servicios
          "Alquiler de barcos con licencia", ...eraCopy(["Alquiler de barcos sin licencia"], []),
          "Licencia de Navegación (titulín)", "RD 1188/2025", "Boat Club",
          "Verificación de títulos náuticos extranjeros",
          "Excursión privada con capitán", "Snorkel Costa Brava",
          "Pesca recreativa marítima", "Fondeo en calas",
          "Tarifas estacionales náuticas", "Seguro responsabilidad civil y accidentes",
          // Ecosistema marino y turismo
          "Mediterranean Sea", "Nautical Tourism", "Water Sports",
          "Maritime Safety", "Cabo de Santa Anna", "Botánico Marimurtra",
        ],
        // sameAs: SOLO perfiles oficiales de este negocio (sameAs afirma identidad). Este es el
        // que ven los crawlers (el de client/src/utils/seo-config.ts nunca llega al HTML:
        // SEO.tsx se inhibe si ya hay un ld+json, y client/index.html siempre mete uno).
        // Las marcas hermanas NO van aquí: Coast Rent cuelga de hasPOS, la escuela de
        // subOrganization y Activitatum es un colaborador. TODO: YouTube cuando exista.
        sameAs: [
          "https://maps.app.goo.gl/NHV4PcaFPmwBYqCt5",
          "https://www.instagram.com/costabravarentaboat/",
          "https://www.facebook.com/costabravarentaboat",
          "https://www.tiktok.com/@costabravarentaboat",
          "https://www.linkedin.com/company/costabravarentaboat",
          "https://www.tripadvisor.com/Attraction_Review-g580331-d19938921-Reviews-Costa_Brava_Rent_a_Boat-Blanes_Costa_Brava_Province_of_Girona_Catalonia.html",
        ],
        // Escuela hermana (misma empresa): relación por @id, sin afirmar que imparte nada.
        subOrganization: [{ "@id": `${ESCOLA_NAUTICA_DOMAIN}/#organization` }],
        // Punto de venta en Lloret: la tienda de Coast Rent en Carabela (mismo @id que en
        // coastrent.es). Se publica ya con validFrom; el copy visible se gatea por fecha.
        hasPOS: carabelaPosJsonLd(),
        hasMerchantReturnPolicy: {
          "@type": "MerchantReturnPolicy",
          "@id": "https://www.costabravarentaboat.com/#return-policy",
          applicableCountry: "ES",
          returnPolicyCategory: "https://schema.org/MerchantReturnNotPermitted",
          refundType: "https://schema.org/NoReturnRefund",
          additionalType: "https://www.costabravarentaboat.com/terms-conditions",
          description: CANCELLATION_POLICY_ES,
        },
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: [
            ".hero-title",
            ".hero-subtitle",
            "h1",
            "h2",
            ".faq-answer",
            "[data-speakable]"
          ]
        }
      };
      // potentialAction SearchAction removed 2026-05: urlTemplate `/?q=`
      // didn't resolve to a working search page. Re-introduce when a
      // real /search endpoint is built.
      const webSite = {
        "@type": "WebSite",
        "@id": `${BASE_URL}/#website`,
        name: "Costa Brava Rent a Boat Blanes",
        url: BASE_URL,
        inLanguage: ["es-ES","en-GB","ca-ES","fr-FR","de-DE","nl-NL","it-IT","ru-RU"],
        publisher: { "@type": "LocalBusiness", "@id": `${BASE_URL}/#organization` }
      };
      // HowTo + (non-es) FAQ come from the locale bundle, never from es/en literals: the home JSON-LD
      // used to ship Spanish description/FAQ/HowTo to every language.
      const homeLd = I18N_BY_LANG[lang] ?? i18nEs;
      const howToT = homeLd.homeHowTo ?? i18nEs.homeHowTo;
      const howTo = {
        "@type": "HowTo",
        name: howToT.name,
        description: howToT.description,
        totalTime: "PT5M",
        estimatedCost: { "@type": "MonetaryAmount", currency: "EUR", value: String(getSegmentPriceRange("fleet").low) },
        step: howToT.steps.map((st, idx) => ({ "@type": "HowToStep", position: idx + 1, name: st.name, text: st.text })),
      };
      const faqEs = {
        "@type": "FAQPage",
        "@id": `${BASE_URL}/#faq`,
        mainEntity: [
          {
            "@type": "Question",
            name: "¿Cuáles son los precios del alquiler?",
            acceptedAnswer: {
              "@type": "Answer",
              text: eraCopy(
                "Barcos sin licencia desde 70€ con gasolina incluida (1h, 2h, 3h, 4h, 6h o dia completo). Barcos con licencia desde 175€ sin gasolina incluida (2h, 4h, 8h). Los precios varian segun temporada (julio/agosto) y embarcacion.",
                "Lanchas con licencia desde 175€ por 2 horas (2h, 4h u 8h) y excursion privada con patron desde 265€ por 2 horas. La gasolina se paga aparte segun consumo. Los precios varian segun temporada (julio/agosto) y embarcacion.",
              )
            }
          },
          {
            "@type": "Question",
            name: "¿Qué titulación necesito para alquilar un barco?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Para nuestras lanchas de 80 a 115 CV basta la Licencia de Navegación (LN), la titulación mínima, o cualquier título superior (PNB, PER, Capitán de Yate) o extranjero equivalente como el ICC, el Permis Côtier francés o el SBF See alemán; lo verificamos gratis online antes de que reserves y debes traer el original el día de la salida."
            }
          },
          {
            "@type": "Question",
            name: "¿Puedo alquilar un barco sin tener licencia náutica?",
            acceptedAnswer: {
              "@type": "Answer",
              text: eraCopy(
                "Hasta el 30 de septiembre de 2026, sí: tenemos barcos sin licencia de hasta 15 CV y solo necesitas ser mayor de 18 años, con briefing completo antes de salir. A partir del 1 de octubre de 2026 el RD 1188/2025 exige título náutico a todo arrendatario de una embarcación a motor; la Licencia de Navegación (titulín) se saca en un día, sin examen, y te organizamos el curso. La excursión privada con patrón no requiere titulación en ninguna fecha.",
                "Para llevar tú el barco, no: desde el 1 de octubre de 2026 el RD 1188/2025 exige título náutico a todo arrendatario de una embarcación a motor, y ya no alquilamos barcos sin licencia. La Licencia de Navegación (titulín) se saca en un día, sin examen, y con ella llevas nuestras tres lanchas. Sin título, la excursión privada con patrón es la alternativa: el patrón lleva el barco.",
              )
            }
          },
          {
            "@type": "Question",
            name: "¿Qué es el titulín y cómo me lo saco?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "El titulín es la Licencia de Navegación, el título náutico más rápido de España: un día de curso con 2 horas de teoría y 4 de prácticas a bordo, sin examen, y no caduca. Permite gobernar embarcaciones a motor de hasta 6 metros, de día y hasta 2 millas náuticas de un abrigo. Te organizamos el curso y lo combinamos con tu primer alquiler."
            }
          },
          {
            "@type": "Question",
            name: "¿Qué está incluido en el precio?",
            acceptedAnswer: {
              "@type": "Answer",
              text: eraCopy(
                "Incluido en todos los alquileres: embarcación equipada, gasolina (en barcos sin licencia), chalecos salvavidas, kit de seguridad, ancla, escalera de baño, instrucciones de uso y seguro básico.",
                "Incluido en todos los alquileres: embarcación equipada, chalecos salvavidas, kit de seguridad, ancla, escalera de baño, instrucciones de uso y seguro básico. La gasolina se paga aparte segun consumo.",
              )
            }
          },
          {
            "@type": "Question",
            name: "¿Cuál es la política de cancelación?",
            acceptedAnswer: {
              "@type": "Answer",
              text: CANCELLATION_POLICY_ES
            }
          },
          {
            "@type": "Question",
            name: "¿Por dónde puedo navegar?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Con Licencia de Navegación o título superior navegas por la Costa Brava hasta 2 millas de la costa: Lloret en 15 minutos, Cala Canyelles, Tossa de Mar en 30-45 minutos y, en jornada completa, Sant Feliu de Guíxols y Platja d'Aro. Los barcos sin titulación quedan entre Playa de Fenals al norte y el final de la playa de Blanes al sur, siempre a menos de 2 millas de la costa."
            }
          },
          {
            "@type": "Question",
            name: "¿Qué pasa si hace mal tiempo?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Si suspendemos nosotros la salida por mal tiempo, eliges entre una nueva fecha sin coste, un bono por el importe abonado con validez de 12 meses o la devolución íntegra en dinero. El criterio de suspensión es objetivo: aviso costero oficial de AEMET para la zona en la franja horaria de tu alquiler, viento sostenido o rachas superiores a 20 nudos, o la decisión de nuestro personal por motivos de seguridad. Con la Garantía de mal tiempo decides tú: si la previsión de AEMET publicada la víspera indica aviso costero o viento de 15 nudos o más para tu franja, puedes cancelar hasta la hora de salida con devolución íntegra (excluido el precio de la propia garantía), aunque la salida fuera posible. Sin la garantía, si la salida es posible y prefieres no venir, no hay devolución."
            }
          },
          {
            "@type": "Question",
            name: "¿Necesito experiencia previa?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Experiencia previa no: lo que hace falta es la titulación. Antes de zarpar te damos una explicación completa del barco (10-15 min), y si es tu primera vez al timón con la Licencia de Navegación recién sacada, te acompañamos en la maniobra de salida del puerto."
            }
          },
          {
            "@type": "Question",
            name: "¿Puedo llevar comida y bebida?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "¡Por supuesto! Puedes traer tu propia comida, bebidas y snacks. Tenemos nevera a bordo. Solo pedimos que no se use cristal por seguridad."
            }
          },
        ]
      };
      // Every language, Spanish included: the same 8 Q&A the home body shows (t.faqPreview.slice(0, 8), {var} interpolation), in the page language.
      // faqEs below is only the fallback if the bundle has no faqPreview items.
      const faqPreviewItems = (homeLd.faqPreview?.items ?? []).slice(0, 8);
      const faqLdVars = faqPreviewItems.length ? await loadFaqVars() : undefined;
      const faq = faqLdVars
        ? {
            "@type": "FAQPage",
            "@id": `${BASE_URL}/#faq`,
            mainEntity: faqPreviewItems.map((it) => ({
              "@type": "Question",
              name: plainText(substituteFaqVars(it.question, faqLdVars)),
              acceptedAnswer: { "@type": "Answer", text: plainText(substituteFaqVars(it.answer, faqLdVars)) },
            })),
          }
        : faqEs;
      // The season is already declared in openingHoursSpecification (validFrom/validThrough);
      // a standing "Event" with a forced performer/offer on the home is not an event.
      const siteNav = buildSiteNavigation(lang);
      const jsonLd = {
        "@context": "https://schema.org",
        "@graph": [localBusiness, webSite, siteNav, howTo, faq]
      };
      // SSR body fallback for AI crawlers (CCBot, ClaudeBot etc.) that parse
      // HTML but don't execute React hydration. Contains the citation-worthy
      // facts a LLM would extract for "what is Costa Brava Rent a Boat".
      // Use the real per-language hero copy so the pre-hydration paint matches
      // the H1 React eventually renders (Hero.tsx → t.hero.title) AND is in the
      // visitor's language. Before this, the SSR fallback H1/summary were
      // ES/EN-only, so a German visitor saw a Spanish H1 flash before hydration
      // (the reported "página en castellano" symptom). Falls back to the brand
      // string only if a locale somehow lacks the hero block.
      const heroT = (I18N_BY_LANG[lang] ?? i18nEs).hero;
      const homeH1 = heroT?.title ?? "Costa Brava Rent a Boat, Blanes";
      const homeSummary = eraCopy(heroT?.summaryGeo, heroT?.summaryGeoPostEra ?? heroT?.summaryGeo) ?? heroT?.subtitle ?? "";
      // The three money pages of the 2026 pivot. Without these the JS-less crawler
      // reads about the licence requirement and has no route to act on it: the menu
      // and hero links only exist after hydration.
      // Labels come from the locale bundle, not an es/en ternary: this fallback is
      // the ONLY thing GPTBot/ClaudeBot read, so the other six languages must not
      // get Spanish anchor text.
      const tHome = I18N_BY_LANG[lang] ?? i18nEs;
      const licensedLabel = tHome.boats?.withLicense ?? i18nEs.boats.withLicense;
      const licensedHref = `${BASE_URL}/${lang}/${getSlugForPage("categoryLicensed", lang)}`;
      const titulinLabel = tHome.navigationLicensePage?.navLabel ?? i18nEs.navigationLicensePage?.navLabel ?? "Titulín";
      const titulinHref = `${BASE_URL}/${lang}/${getSlugForPage("navigationLicense", lang)}`;
      const captainedLabel = tHome.captainedPage?.crossLinkLabel ?? i18nEs.captainedPage?.crossLinkLabel ?? "";
      const captainedHref = `${BASE_URL}/${lang}/${getSlugForPage("categoryCaptained", lang)}`;
      // Keyword anchor ("Alquiler de motos de agua en Blanes"): the home ranks
      // for jet ski queries in EN/NL and should hand that to the hub.
      const jetskiLabel = tHome.jetskiHub?.hero?.title ?? tHome.jetskiHub?.navLabel ?? i18nEs.jetskiHub.navLabel;
      const jetskiHref = `${BASE_URL}/${lang}/${getSlugForPage("jetskiHub", lang)}`;
      const efoilLabel = tHome.jetskiLanding?.efoil?.navLabel ?? "eFoil";
      const efoilHref = `${BASE_URL}/${lang}/${getSlugForPage("efoilBlanes", lang)}`;
      // Where-to-rent links. The home used to link none of the location pages, so the Blanes
      // landing (the page meant to own "alquiler barco blanes") was an orphan for the JS-less
      // crawler while the home absorbed that intent. Anchors are the pages' own translated H1s
      // (keyword anchors), never a hardcoded string.
      const lpHome = tHome.locationPages;
      const placeLinks: Array<{ href: string; label: string | undefined }> = [
        { href: `${BASE_URL}${getLocalizedPath("locationBlanes", lang)}`, label: lpHome?.blanes?.hero?.title },
        { href: `${BASE_URL}${getLocalizedPath("locationLloret", lang)}`, label: lpHome?.lloret?.hero?.title },
        { href: `${BASE_URL}${getLocalizedPath("locationTossa", lang)}`, label: lpHome?.tossa?.hero?.title },
        { href: `${BASE_URL}${getLocalizedPath("routes", lang)}`, label: tHome.breadcrumbs?.routes },
        { href: `${BASE_URL}${getLocalizedPath("blog", lang)}`, label: tHome.breadcrumbs?.blog },
      ];
      const placeLinksHtml = placeLinks
        .filter((l) => l.label)
        .map((l) => `  <a href="${l.href}">${esc(l.label as string)}</a>`)
        .join(" ·\n");
      // Visible text of the home for the JS-less crawler, 100% from the locale bundle
      // (no es/en ternary, no literal fleet counts or prices: applyFleetStatsToText has
      // nothing to rewrite here). Sections follow the three ways to rent after RD 1188/2025:
      // licensed powerboats (Licencia de Navegación), captained excursion, titulín pillar.
      const hs = tHome.homeSsr;
      const ctaLabel = tHome.captainedPage?.ctaButton ?? "WhatsApp";
      const section = (title: string | undefined, paras: Array<string | undefined>): string => {
        const body = paras.filter(Boolean).map((x) => `<p>${esc(x as string)}</p>`).join("\n");
        return title && body ? `<h2>${esc(title)}</h2>\n${body}` : "";
      };
      const fe = tHome.features;
      const facts = [
        ...[fe.security, fe.capacity, fe.includes, fe.personalAttention].map((f) => (f ? `${f.title}: ${f.description}` : "")),
        `${tHome.contact?.location ?? ""}. ${tHome.contact?.scheduleTime ?? ""}`,
        hs?.hours,
        hs?.coves,
        tHome.hero?.whatsappContact,
      ].filter((f): f is string => Boolean(f && f.trim() !== "."));
      // Same 8 Q&A the hydrated FAQPreview renders (t.faqPreview, 8 locales, {var} interpolation),
      // so the JS-less crawler reads the answers the visitor sees, in the page language.
      let homeFaqVars: FaqVars;
      try {
        homeFaqVars = computeFaqVars(await storage.getAllBoats());
      } catch {
        homeFaqVars = computeFaqVars(undefined); // static catalog fallbacks
      }
      const faqSub = (txt: string): string => substituteFaqVars(txt, homeFaqVars).replace(/<[^>]+>/g, "");
      const homeFaqHtml = (tHome.faqPreview?.items ?? [])
        .slice(0, 8)
        .map((i) => `<h3>${esc(faqSub(i.question))}</h3>\n<p>${esc(faqSub(i.answer))}</p>`)
        .join("\n");
      // The three business lines as real links (rental, Boat Club, school): a JS-less crawler used to
      // read the tiles as plain text and the only Boat Club link sat in a row of unrelated anchors.
      // The school tile points at the titulín pillar (its own site is linked from there); its status
      // text comes from i18n, always future tense.
      const businessLines = tHome.businessLinesSection;
      const lineHrefs = [licensedHref, `${BASE_URL}${getLocalizedPath("boatClub", lang)}`, titulinHref];
      const businessLinesHtml = businessLines?.title && businessLines.tiles?.length
        ? [
            `<h2>${esc(businessLines.title)}</h2>`,
            businessLines.subtitle ? `<p>${esc(businessLines.subtitle)}</p>` : "",
            ...businessLines.tiles.map((x, i) => `<p><a href="${lineHrefs[i] ?? titulinHref}">${esc(x.name)}</a>: ${esc(x.status)}</p>`),
          ].filter(Boolean).join("\n")
        : "";
      const bodyFallback = `
<h1>${esc(homeH1)}</h1>
<p>${esc(homeSummary)}</p>
<p>${esc(heroT?.specsLine ?? "")}</p>
<p>
${placeLinksHtml}
</p>
${section(fe.withLicense?.title, [fe.withLicense?.description, heroT?.licenseNote])}
${section(tHome.captainedPage?.crossLinkLabel, [tHome.captainedPage?.heroDescription])}
${section(tHome.navigationLicensePage?.hero?.title, [tHome.navigationLicensePage?.fleet?.body, heroT?.subtitleLine2])}
${businessLinesHtml}
<h2>${esc(fe.title)}</h2>
<ul>
${facts.map((f) => `  <li>${esc(f)}</li>`).join("\n")}
</ul>
<p>${esc(tHome.boatDetail?.ssrInsurance ?? "")}</p>
${tHome.faqPreview?.title ? `<h2>${esc(tHome.faqPreview.title)}</h2>\n${homeFaqHtml}` : ""}
<p>
  <a href="${licensedHref}">${esc(licensedLabel)}</a> ·
  <a href="${titulinHref}">${esc(titulinLabel)}</a> ·
  <a href="${captainedHref}">${esc(captainedLabel)}</a> ·
  <a href="${BASE_URL}${getLocalizedPath("boatClub", lang)}">${esc(tHome.boatClubPage?.navLabel ?? "Boat Club")}</a> ·
  <a href="${jetskiHref}">${esc(jetskiLabel)}</a> ·
  <a href="${efoilHref}">${esc(efoilLabel)}</a>
</p>
<p>
  <a href="https://wa.me/34611500372">${esc(ctaLabel)}</a> ·
  <a href="${BASE_URL}${getLocalizedPath("pricing", lang)}">${esc(tHome.features.exploreLinks?.pricing ?? i18nEs.features.exploreLinks?.pricing ?? "")}</a> ·
  <a href="${BASE_URL}${getLocalizedPath("faq", lang)}">${esc(tHome.nav.faq)}</a>
</p>
      `.replace(/\n{2,}/g, "\n").trim();
      return { meta, jsonLd, availableLanguages, bodyFallback, heroShell: buildHomeHeroShell(heroT) };
    }

    // /tienda - Product schema per colourway + FAQPage.
    // These schemas used to be emitted only by the client SEO component, which
    // self-disables whenever a non-client ld+json tag is already in the document
    // — and index.html ships one (LocalBusiness + WebSite) on every page. Net
    // effect: the shop's price and availability markup never reached the DOM at
    // all. Mirroring it here is the same contract STATIC_META already follows
    // for titles (see the seo-config mirror rule in CLAUDE.md).
    else if (metaKey === "/tienda") {
      const sp = (I18N_BY_LANG[lang] ?? i18nEs).shopPage;
      const stats = getShopStats();
      const products = SHOP_PRODUCTS.flatMap((product) =>
        product.colors.map((color) => {
          const info = product.i18nKey === "tee" ? sp.products.tee : sp.products.tote;
          const live = stats.find((p) => p.productId === product.id);
          const colorLabel = sp.colors[color] ?? color;
          return {
            "@type": "Product",
            "@id": `${BASE_URL}${metaKey}#${product.id}-${color}`,
            name: product.colors.length > 1 ? `${info.name} (${colorLabel})` : info.name,
            description: info.description,
            image: (product.images[color]?.shots ?? []).map((shot) => `${BASE_URL}${shot.src}`),
            color: colorLabel,
            brand: { "@type": "Brand", name: "Costa Brava Rent a Boat x Laura Cabanas" },
            offers: {
              "@type": "Offer",
              priceCurrency: "EUR",
              price: ((live?.priceCents ?? product.defaultPriceCents) / 100).toFixed(2),
              availability: live?.inStockByColor[color] !== false
                ? "https://schema.org/InStock"
                : "https://schema.org/OutOfStock",
              url: `${BASE_URL}${getLocalizedPath("tienda", lang)}`,
            },
          };
        }),
      );
      const shopFaq = {
        "@type": "FAQPage",
        "@id": `${BASE_URL}${metaKey}#faq`,
        mainEntity: sp.faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      };
      const breadcrumb = buildBreadcrumb([
        homeCrumb,
        { name: sp.navLabel, url: `${BASE_URL}${getLocalizedPath("tienda", lang)}` },
      ]);
      const shopBody = [
        `<h1>${esc(sp.hero.title)}</h1>`,
        `<p>${esc(sp.hero.subtitle)}</p>`,
        `<p>${esc(sp.hero.limitedNote)}</p>`,
        `<h2>${esc(sp.products.tee.name)}</h2>`,
        `<p>${esc(sp.products.tee.description)}</p>`,
        `<h2>${esc(sp.products.tote.name)}</h2>`,
        `<p>${esc(sp.products.tote.description)}</p>`,
        `<p>${esc(sp.fitNote)}</p>`,
        bulletsHtml([sp.trust.pickup, sp.trust.shipping, sp.trust.payment]),
        `<h2>${esc(sp.pack.title)}</h2>`,
        `<p>${esc(sp.pack.text)}</p>`,
        `<h2>${esc(sp.designer.title)}</h2>`,
        `<p>${esc(sp.designer.text)}</p>`,
        `<h2>${esc(sp.delivery.title)}</h2>`,
        `<h3>${esc(sp.delivery.pickupTitle)}</h3>\n<p>${esc(sp.delivery.pickupText)}</p>`,
        `<h3>${esc(sp.delivery.pickupLauraTitle)}</h3>\n<p>${esc(sp.delivery.pickupLauraText)}</p>`,
        `<h3>${esc(sp.delivery.shippingTitle)}</h3>\n<p>${esc(sp.delivery.shippingText)}</p>`,
        `<h2>${esc(sp.faqTitle)}</h2>`,
        ...sp.faq.map((f) => `<h3>${esc(f.q)}</h3>\n<p>${esc(f.a)}</p>`),
        `<h2>${esc(sp.boatCta.title)}</h2>`,
        `<p>${esc(sp.boatCta.text)}</p>`,
        internalLinksHtml(lang, ["home", "licensed", "captained", "pricing", "blanes"]),
      ].join("\n");
      return {
        meta,
        jsonLd: { "@context": "https://schema.org", "@graph": [...products, shopFaq, breadcrumb] },
        availableLanguages,
        bodyFallback: shopBody,
      };
    }

    // /boat-club-blanes - landing del club de barcos por suscripcion (lista de espera, sin
    // cobros). El bodyFallback es lo unico que ven los bots sin JS (el prerender no corre en
    // prod): lleva el contenido entero y enlaces internos. Los Offer salen de las mismas
    // constantes que las tarjetas de planes (shared/boatClubPricing.ts). Espejo del Service de boat-club.tsx.
    else if (metaKey === "/boat-club-blanes") {
      const t = I18N_BY_LANG[lang] ?? i18nEs;
      const sp = t.boatClubPage;
      const pageUrl = `${BASE_URL}${getLocalizedPath("boatClub", lang)}`;
      const licenseHref = `${BASE_URL}${getLocalizedPath("navigationLicense", lang)}`;
      const service = {
        "@type": "Service",
        "@id": `${BASE_URL}/#service-boat-club`,
        name: sp.hero.title,
        serviceType: sp.navLabel,
        description: sp.seoDescription,
        url: pageUrl,
        image: `${BASE_URL}/images/boat-club/boat-club-blanes-hero.webp`,
        provider: { "@type": "LocalBusiness", "@id": `${BASE_URL}/#organization` },
        areaServed: { "@type": "Place", name: "Blanes, Costa Brava" },
        offers: boatClubOffersJsonLd((sp.plans ?? []).map((pl) => pl.name), pageUrl, sp.offSeason?.name),
      };
      const faq = {
        "@type": "FAQPage",
        "@id": `${BASE_URL}${metaKey}#faq`,
        mainEntity: (sp.faq ?? []).map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: unmark(f.a) },
        })),
      };
      const breadcrumb = buildBreadcrumb([homeCrumb, { name: sp.navLabel, url: pageUrl }]);

      // Coste por salida (espejo de CostPerOuting.tsx): lista de texto con las cifras de las constantes.
      const outingLines = BOAT_CLUB_MONTHLY_EUR.map((monthly, i) => {
        const partners = i === BOAT_CLUB_DUO_INDEX ? 2 : 1;
        const cells = BOAT_CLUB_OUTING_TRIPS.map((n) => `${sp.outing.trips.replace("{n}", String(n))} ${boatClubCostPerOuting(monthly, n, partners)} €`).join("; ");
        return `  <li>${esc(sp.plans[i]?.name ?? "")}${partners > 1 ? ` (${esc(sp.outing.perPartner)})` : ""}: ${esc(cells)}</li>`;
      }).join("\n");

      // Misma referencia de alquiler que CostPerOuting.tsx (Pacific 625, temporada baja, 4 h).
      const rentalRef = BOAT_DATA["pacific-craft-625"]?.pricing.BAJA.prices["4h"];
      const outingNote = `${rentalRef ? `${sp.outing.rentalRef.replace("{price}", `${rentalRef} €`)} ` : ""}${sp.outing.fuelNote}`;

      // La pagina ya no pinta eyebrow: el cuerpo SSR tampoco lo emite.
      const bodyFallback = `
<h1>${esc(sp.hero.title)}</h1>
<p>${esc(sp.hero.subtitle)}</p>
<h2>${esc(sp.howTitle)}</h2>
<ol>
${(sp.steps ?? []).map((st) => `  <li>${esc(st.title)}: ${esc(st.text)}</li>`).join("\n")}
</ol>
<h3>${esc(sp.includesTitle)}</h3>
<ul>
${(sp.includes ?? []).map((i) => `  <li>${esc(i)}</li>`).join("\n")}
</ul>
<h2>${esc(sp.plansTitle)}</h2>
<p>${esc(sp.plansIntro)}</p>
<ul>
${(sp.plans ?? []).map((pl) => `  <li>${esc(pl.name)}, ${esc(pl.price)} ${esc(pl.per)}: ${esc(pl.summary)} ${esc((pl.features ?? []).join("; "))}.${pl.note ? ` ${esc(pl.note)}` : ""}</li>`).join("\n")}
</ul>
<p>${esc(sp.pricing.allPlans)} ${esc(sp.ctaNote)}</p>
<p>${esc(sp.pricing.payLabel)}: ${esc(sp.pricing.payMonthly)}; ${esc(sp.pricing.payUpfront)}.</p>
<h3>${esc(sp.offSeason.name)}</h3>
<p>${esc(sp.offSeason.price)} ${esc(sp.offSeason.per)}: ${esc(sp.offSeason.summary)} ${esc(sp.offSeason.totalLine.replace("{total}", `${BOAT_CLUB_OFFSEASON_MONTHLY_EUR * BOAT_CLUB_OFFSEASON_MONTHS} €`))} ${esc(sp.offSeason.features.join("; "))}. ${esc(sp.offSeason.note)}</p>
<p>${esc(sp.plansFootnote)}</p>
<h3>${esc(sp.weekend.title)}</h3>
<p>${esc(sp.weekend.all)}; ${esc(sp.weekend.some)}. ${esc(sp.weekend.note)}</p>
<ul>
${sp.weekend.rows.map((r) => `  <li>${esc(r.label)}: ${esc(r.text)}</li>`).join("\n")}
</ul>
<h3>${esc(sp.signup.title)}</h3>
<ul>
${sp.signup.rows.map((r) => `  <li>${esc(r.label)}: ${esc(r.text)}</li>`).join("\n")}
</ul>
<p>${esc(sp.signup.note)}</p>
<h2>${esc(sp.compareTitle)}</h2>
<p>${esc(sp.compareIntro)}</p>
<ul>
${(sp.compare ?? []).map((c) => `  <li>${esc(c.title)}: ${esc(c.text)}</li>`).join("\n")}
</ul>
<h3>${esc(sp.outing.title)}</h3>
<p>${esc(sp.outing.intro)}</p>
<ul>
${outingLines}
</ul>
<p>${esc(outingNote)}</p>
<h3>${esc(sp.requirementsTitle)}</h3>
<ul>
${(sp.requirements ?? []).map((r) => `  <li>${linkMarked(r, licenseHref)}</li>`).join("\n")}
</ul>
<h3>${esc(sp.proof.title)}</h3>
<p>${esc(sp.proof.text.replace("{rating}", BUSINESS_RATING_STR).replace("{count}", BUSINESS_REVIEW_COUNT_STR))} <a href="${esc(GBP_PROFILE_URL)}">${esc(sp.proof.link)}</a></p>
<h2>${esc(sp.faqTitle)}</h2>
${(sp.faq ?? []).map((f) => `<h3>${esc(f.q)}</h3>\n<p>${linkMarked(f.a, licenseHref)}</p>`).join("\n")}
<p>
${(["locationBlanes", "categoryLicensed", "categoryCaptained", "navigationLicense"] as const).map((key, i) => `  <a href="${BASE_URL}${getLocalizedPath(key, lang)}">${esc(t.relatedContent?.items?.boatClub?.[i]?.title ?? "")}</a>`).join(" ·\n")}
</p>
      `.trim();

      return {
        meta,
        jsonLd: { "@context": "https://schema.org", "@graph": [service, faq, breadcrumb] },
        availableLanguages,
        bodyFallback,
      };
    }

    // /alquiler-motos-lloret - página puente hacia Coast Rent (Lloret, misma propiedad).
    // Hasta 2026-11 solo tenía meta: el HTML servido no llevaba NI UN enlace a coastrent.es
    // (curl -A GPTBot lo confirmó), así que para los crawlers sin JS el puente no existía.
    // Misma lógica que la rama de actividades de abajo: lo que importa son los enlaces.
    else if (metaKey === "/alquiler-motos-lloret") {
      const sp = (I18N_BY_LANG[lang] ?? i18nEs).scootersPage;
      const co = (I18N_BY_LANG[lang] ?? i18nEs).coastrentOffice;
      const pageUrl = `${BASE_URL}${getLocalizedPath("scooters", lang)}`;
      // Espejo del Service que emite scooters.tsx (que nunca llega al DOM: SEO.tsx se inhibe
      // porque index.html ya trae un ld+json). Mismo @id del provider que usa coastrent.es.
      const service = {
        "@type": "Service",
        "@id": `${BASE_URL}/#service-scooters`,
        name: sp.hero.title,
        serviceType: sp.navLabel,
        description: sp.seoDescription,
        url: pageUrl,
        image: `${BASE_URL}/images/scooters/alquiler-scooter-lloret-de-mar-costa-brava.webp`,
        provider: {
          "@type": "LocalBusiness",
          "@id": COASTRENT_ORG_ID,
          name: "Coast Rent",
          url: COASTRENT_DOMAIN,
          address: { "@type": "PostalAddress", addressLocality: "Lloret de Mar", addressRegion: "Girona", addressCountry: "ES" },
        },
        areaServed: { "@type": "Place", name: "Lloret de Mar, Costa Brava" },
      };
      const faq = {
        "@type": "FAQPage",
        "@id": `${BASE_URL}${metaKey}#faq`,
        mainEntity: (sp.faq ?? []).map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      };
      const breadcrumb = buildBreadcrumb([homeCrumb, { name: sp.navLabel, url: pageUrl }]);

      const bodyFallback = `
<h1>${esc(sp.hero.title)}</h1>
<p>${esc(sp.hero.subtitle)}</p>
<p>${esc(sp.intro)}</p>
<h2>${esc(sp.vehiclesTitle)}</h2>
<ul>
${(sp.vehicles ?? []).map((v) => `  <li>${esc(v.name)}: ${esc(v.description)}</li>`).join("\n")}
</ul>
<h2>${esc(sp.combineTitle)}</h2>
<p>${esc(sp.combineText)}</p>
<h2>${esc(sp.operatedByTitle)}</h2>
<p>${esc(sp.operatedByText)}</p>
<p>
  <a href="${coastrentUrl("home", lang, "bridge")}">${esc(sp.cta)}</a> ·
  <a href="${coastrentUrl("catalog", lang, "bridge")}">${esc(co.catalogCta)}</a>
</p>
${coastrentOfficeHtml("bridge")}
      `.trim();

      return {
        meta,
        jsonLd: { "@context": "https://schema.org", "@graph": [service, faq, breadcrumb] },
        availableLanguages,
        bodyFallback,
      };
    }

    // /faq - FAQPage schema (critical for AI search extraction)
    // /actividades-costa-brava - bridge page to Activitatum (sister agency).
    // Production serves no prerendered snapshot, so this fallback is the ONLY
    // body a JS-less crawler reads. The whole point of the page is the outbound
    // links, so they have to live here and not just in the hydrated JSX.
    else if (metaKey === "/actividades-costa-brava") {
      const ap = (I18N_BY_LANG[lang] ?? i18nEs).activitiesPage ?? i18nEs.activitiesPage!;
      const linkFor = (key: keyof typeof ACTIVITATUM_PICKS) =>
        activitatumUrl(ACTIVITATUM_PICKS[key].path, lang, "bridge");

      const faq = {
        "@type": "FAQPage",
        "@id": `${BASE_URL}${metaKey}#faq`,
        mainEntity: (ap.faq ?? []).map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      };
      const breadcrumb = {
        "@type": "BreadcrumbList",
        "@id": `${BASE_URL}${metaKey}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Costa Brava Rent a Boat", item: BASE_URL },
          { "@type": "ListItem", position: 2, name: ap.navLabel, item: `${BASE_URL}${metaKey}` },
        ],
      };

      const renderList = (keys: (keyof typeof ACTIVITATUM_PICKS)[]) =>
        keys
          .map((key) => {
            const copy = ap.activities?.[key];
            if (!copy) return "";
            return `  <li><a href="${linkFor(key)}">${esc(copy.name)}</a>: ${esc(ap.priceFrom)} ${ACTIVITATUM_PICKS[key].priceEur} EUR. ${esc(copy.note)}</li>`;
          })
          .filter(Boolean)
          .join("\n");

      const bodyFallback = `
<h1>${esc(ap.hero?.title)}</h1>
<p>${esc(ap.hero?.subtitle)}</p>
<p>${esc(ap.intro)}</p>
<h2>${esc(ap.afterBoatTitle)}</h2>
<p>${esc(ap.afterBoatIntro)}</p>
<ul>
${renderList(activitatumPicksBySlot("afterBoat") as (keyof typeof ACTIVITATUM_PICKS)[])}
</ul>
<h2>${esc(ap.landDayTitle)}</h2>
<p>${esc(ap.landDayIntro)}</p>
<ul>
${renderList(activitatumPicksBySlot("landDay") as (keyof typeof ACTIVITATUM_PICKS)[])}
</ul>
<h2>${esc(ap.rainyDayTitle)}</h2>
<ul>
${renderList(activitatumPicksBySlot("rainyDay") as (keyof typeof ACTIVITATUM_PICKS)[])}
</ul>
<h2>${esc(ap.operatedByTitle)}</h2>
<p>${esc(ap.operatedByText)}</p>
<p>
  <a href="${activitatumTopicUrl("blanes", lang, "bridge")}">${esc(ap.cta)}</a> ·
  <a href="${activitatumTopicUrl("lloret", lang, "bridge")}">${esc(ap.ctaSecondary)}</a>
</p>
      `.trim();

      return {
        meta,
        jsonLd: { "@context": "https://schema.org", "@graph": [faq, breadcrumb] },
        availableLanguages,
        bodyFallback,
      };
    }

    else if (metaKey === "/faq") {
      // Full FAQPage from i18n (same source + interpolation as the client's
      // faqSchemaFromI18n in faq.tsx) — previously 5 hardcoded Q&A in es/en
      // while the client rendered 39 items in 8 languages. Missing keys in a
      // locale fall back to ES via the merge so SSR never shrinks the set.
      const fp = (I18N_BY_LANG[lang] ?? i18nEs).faqPage ?? i18nEs.faqPage;
      const faqItems = await getFaqItems(lang);
      const faqPage = {
        "@type": "FAQPage",
        "@id": `${BASE_URL}${getLocalizedPath("faq", lang)}#faq`,
        name: fp?.schemaName,
        description: fp?.schemaDescription,
        mainEntity: faqItems.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      };
      const breadcrumb = buildBreadcrumb([homeCrumb, { name: "FAQ", url: `${BASE_URL}${getLocalizedPath("faq", lang)}` }]);
      // Speakable: voice assistants and AI engines can lift the answer text
      // verbatim. Targets the answer body of every Question/Answer block.
      const speakable = {
        "@type": "SpeakableSpecification",
        cssSelector: ["h1", "h2", "[data-speakable]", ".faq-answer", "[data-faq-answer]"],
      };
      // Production does not prerender: without this body a JS-less crawler gets the schema
      // and an empty <div id="root">. Same items as the schema, as plain headings.
      const faqBodyFallback = [
        `<h1>${esc(fp?.schemaName ?? "FAQ")}</h1>`,
        `<p>${esc(fp?.schemaDescription ?? "")}</p>`,
        ...faqItems.map(
          (item) => `<h2>${esc(item.question)}</h2>\n<p>${esc(item.answer)}</p>`,
        ),
      ].join("\n");
      return { meta, jsonLd: { "@context": "https://schema.org", "@graph": [{ ...faqPage, speakable }, breadcrumb] }, availableLanguages, bodyFallback: faqBodyFallback };
    }

    // /testimonios - LocalBusiness with AggregateRating only; the real GBP reviews go in the body
    else if (metaKey === "/testimonios") {
      const aggregateRating = buildAggregateRating();
      const localBusiness: Record<string, unknown> = {
        "@type": "LocalBusiness",
        "@id": `${BASE_URL}/#organization`,
        name: "Costa Brava Rent a Boat Blanes",
        url: BASE_URL,
        telephone: "+34611500372",
        address: {
          "@type": "PostalAddress",
          streetAddress: BUSINESS_STREET,
          addressLocality: "Blanes",
          addressRegion: "Girona",
          postalCode: "17300",
          addressCountry: "ES",
        },
        aggregateRating,
        image: `${BASE_URL}/og-image.webp`,
      };
      // No individual Review entries in the JSON-LD: Google's review-snippet guidelines exclude reviews a business
      // publishes about itself (embedded GBP widgets included), and the client page already emits aggregate only.
      // The reviews themselves go in the body, attributed to Google, from the SAME source as the client page
      // (the GBP sync behind /api/business-stats). They used to come from the `testimonials` table (seed rows) and
      // were read with the wrong field names, so every Review had the author "Cliente".
      const breadcrumb = buildBreadcrumb([homeCrumb, { name: isEn ? "Reviews" : "Opiniones", url: `${BASE_URL}/testimonios` }]);
      const tp = (I18N_BY_LANG[lang] ?? i18nEs).testimonios ?? i18nEs.testimonios!;
      const gbp = getCurrentStats();
      const gbpReviews = gbp.reviews.filter((r) => r.text && r.text.trim().length > 0);
      const reviewDate = (r: { publishTime: string | null; relativeTime?: string | null }): string => {
        if (r.publishTime) {
          try {
            return new Date(r.publishTime).toLocaleDateString(lang, { month: "long", year: "numeric", timeZone: "Europe/Madrid" });
          } catch {
            /* fall through to the relative text */
          }
        }
        return r.relativeTime ?? "";
      };
      const reviewsT = (I18N_BY_LANG[lang] ?? i18nEs).reviews;
      const summaryLine = `${BUSINESS_RATING_STR} · ${BUSINESS_REVIEW_COUNT_STR} ${reviewsT?.opinions ?? ""} ${reviewsT?.googleReviews ?? ""}`.replace(/\s+/g, " ").trim();
      const bodyFallback = [
        `<h1>${esc(tp.hero.title)}</h1>`,
        `<p>${esc(tp.hero.subtitle)}</p>`,
        `<p><a href="${esc(GBP_PROFILE_URL)}">${esc(summaryLine)}</a></p>`,
        `<h2>${esc(tp.intro.title)}</h2>`,
        `<p>${esc(tp.intro.paragraph1)}</p>`,
        `<p>${esc(tp.intro.paragraph2)}</p>`,
        ...gbpReviews.map(
          (r) =>
            `<figure>\n<blockquote cite="${esc(GBP_PROFILE_URL)}">${esc(r.text)}</blockquote>\n<figcaption>${esc(r.author || "Google")}${reviewDate(r) ? `, ${esc(reviewDate(r))}` : ""}, ${r.rating}/5</figcaption>\n</figure>`,
        ),
        internalLinksHtml(lang, ["home", "licensed", "captained", "blanes", "pricing"]),
      ].filter(Boolean).join("\n");
      return { meta, jsonLd: { "@context": "https://schema.org", "@graph": [localBusiness, breadcrumb] }, availableLanguages, bodyFallback };
    }

    // /alquiler-barcos-blanes - TouristDestination + FAQPage for Blanes
    else if (metaKey === "/alquiler-barcos-blanes") {
      const destination = {
        "@type": "TouristDestination",
        name: isEn ? "Blanes Port - Boat Rental" : "Puerto de Blanes - Alquiler de Barcos",
        description: isEn
          ? eraCopy("Rent boats in Blanes Port, the gateway to Costa Brava. 9 boats available with and without license. Explore coves, beaches, and the Mediterranean coast.", "Rent boats in Blanes Port, the gateway to Costa Brava. 9 boats available: powerboats with the Licencia de Navegacion (1-day course) and a private excursion with skipper. Explore coves, beaches, and the Mediterranean coast.")
          : eraCopy("Alquila barcos en el Puerto de Blanes, la puerta de la Costa Brava. 9 embarcaciones disponibles con y sin licencia. Explora calas, playas y la costa mediterránea.", "Alquila barcos en el Puerto de Blanes, la puerta de la Costa Brava. 9 embarcaciones disponibles: lanchas con Licencia de Navegación (curso de 1 día) y excursión privada con patrón. Explora calas, playas y la costa mediterránea."),
        url: `${BASE_URL}/alquiler-barcos-blanes`,
        touristType: [
          { "@type": "Audience", audienceType: isEn ? "Nautical tourists" : "Turistas náuticos" },
          { "@type": "Audience", audienceType: isEn ? "Families with children" : "Familias con ninos" },
          { "@type": "Audience", audienceType: isEn ? "Adventure seekers" : "Buscadores de aventura" },
        ],
        geo: { "@type": "GeoCoordinates", latitude: 41.6722504, longitude: 2.7978625 },
        containedInPlace: GEO_HIERARCHY,
        includesAttraction: [
          { "@type": "TouristAttraction", name: "Sa Palomera", sameAs: "https://en.wikipedia.org/wiki/Sa_Palomera" },
          { "@type": "TouristAttraction", name: "Cala Sant Francesc" },
          { "@type": "TouristAttraction", name: "Platja de Blanes" },
          { "@type": "TouristAttraction", name: "Jardin Botanico Marimurtra", sameAs: "https://en.wikipedia.org/wiki/Marimurtra" },
        ],
      };
      const faq = {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: isEn ? "Where is the boat rental point in Blanes?" : "Donde esta el punto de alquiler de barcos en Blanes?",
            acceptedAnswer: { "@type": "Answer", text: isEn
              ? "Our boats depart from Puerto de Blanes (Blanes Port), located at the end of the promenade near Sa Palomera rock."
              : "Nuestros barcos salen del Puerto de Blanes, ubicado al final del paseo maritimo junto a la roca de Sa Palomera." },
          },
          {
            "@type": "Question",
            name: isEn ? "What can I see by boat from Blanes?" : "Que puedo ver en barco desde Blanes?",
            acceptedAnswer: { "@type": "Answer", text: isEn
              ? "From Blanes you can explore Sa Palomera, Cala Sant Francesc, Fenals Beach, Lloret de Mar coves, and even reach Tossa de Mar with a licensed boat."
              : "Desde Blanes puedes explorar Sa Palomera, Cala Sant Francesc, Playa de Fenals, las calas de Lloret de Mar, e incluso llegar a Tossa de Mar con barco con licencia." },
          },
          {
            "@type": "Question",
            name: isEn ? "Is Blanes a good place to rent a boat?" : "Es Blanes un buen lugar para alquilar un barco?",
            acceptedAnswer: { "@type": "Answer", text: isEn
              ? "Yes! Blanes is the gateway to Costa Brava, with calm waters, sheltered port, and proximity to the best coves. Perfect for beginners and experienced sailors."
              : "Si! Blanes es la puerta de la Costa Brava, con aguas tranquilas, puerto abrigado y proximidad a las mejores calas. Perfecto para principiantes y navegantes experimentados." },
          },
        ],
      };
      const breadcrumb = buildBreadcrumb([homeCrumb, { name: isEn ? "Boat Rental in Blanes" : "Alquiler Barcos Blanes", url: `${BASE_URL}/alquiler-barcos-blanes` }]);
      const service = buildLandingService(
        isEn ? "Boat Rental in Blanes, Costa Brava" : "Alquiler de Barcos en Blanes, Costa Brava",
        isEn
          ? eraCopy("Rent license-free and licensed boats from Blanes Port. 9 boats available, up to 7 people, from 70 EUR/hour. Fuel included on license-free boats.", "Rent powerboats with the Licencia de Navegacion (1-day course, no exam) or a private excursion with skipper from Blanes Port. 9 boats available, up to 7 people, from 175 EUR per 2 hours. Fuel charged separately.")
          : eraCopy("Alquiler de barcos sin licencia y con licencia desde el Puerto de Blanes. 9 embarcaciones disponibles, hasta 7 personas, desde 70€/hora. Gasolina incluida en los barcos sin licencia.", "Alquiler de lanchas con Licencia de Navegación (curso de 1 día, sin examen) y excursión privada con patrón desde el Puerto de Blanes. 9 embarcaciones disponibles, hasta 7 personas, desde 175€ por 2 horas. Gasolina aparte."),
        getSegmentPriceRange("fleet"),
      );
      // Native-language body for the JS-less crawler, from the same t.locationPages.blanes the page
      // renders (8 locales, {var} interpolation like Tossa). It used to be ~120 words with a single
      // wa.me link: the landing meant to own "alquiler barco blanes" was an orphan and the home
      // (which linked nothing) kept absorbing that intent.
      const blT = I18N_BY_LANG[lang] ?? i18nEs;
      const bl = blT.locationPages.blanes;
      const bs: Record<string, string> = bl.sections ?? {};
      let blVars: FaqVars;
      try {
        blVars = computeFaqVars(await storage.getAllBoats());
      } catch {
        blVars = computeFaqVars(undefined); // static catalog fallbacks
      }
      const blSub = (txt: string | undefined): string => (txt ? substituteFaqVars(txt, blVars).replace(/<[^>]+>/g, "") : "");
      const blBlock = (title: string | undefined, items: Array<string | undefined>): string => {
        const paras = items.map(blSub).filter(Boolean);
        return title && paras.length ? `<h2>${esc(blSub(title))}</h2>\n${paras.map((x) => `<p>${esc(x)}</p>`).join("\n")}` : "";
      };
      const blFaqHtml = (bl.faqItems ?? [])
        .map((item) => `<h3>${esc(blSub(item.question))}</h3>\n<p>${esc(blSub(item.answer))}</p>`)
        .join("\n");
      const blanesBodyFallback = [
        `<h1>${esc(bl.hero.title)}</h1>`,
        `<p>${esc(blSub(bl.hero.subtitle))}</p>`,
        internalLinksHtml(lang, ["licensed", "captained", "titulin", "pricing", ...LICENSED_BOAT_IDS.map((id): InternalLinkKey => `boat:${id}`), "lloret", "tossa", "home"]),
        blBlock(bs.whyBlanesTitle, [
          `${bs.strategicLocation}: ${bs.strategicLocationDesc}`,
          `${bs.safePorts}: ${bs.safePortsDesc}`,
          `${bs.accessibleCoves}: ${bs.accessibleCovesDesc}`,
          `${bs.allLevels}: ${bs.allLevelsDesc}`,
        ]),
        blBlock(bs.destinationsTitle, [
          `${bs.calaBrava} (${bs.calaBravaTime}): ${bs.calaBravaDesc}`,
          `${bs.lloretDeMar} (${bs.lloretTime}): ${bs.lloretDesc}`,
          `${bs.calaSantFrancesc} (${bs.calaSantFrancescTime}): ${bs.calaSantFrancescDesc}`,
        ]),
        blBlock(bs.fleetTitle, [bs.fleetIntro]),
        blBlock(bs.guideTitle, [
          `${bs.guideRequirementsTitle}: ${bs.guideRequirementsText}`,
          `${bs.guideSeasonTitle}: ${bs.guideSeasonText}`,
          `${bs.guideIncludedTitle}: ${bs.guideIncludedText}`,
          `${bs.guideBookingTitle}: ${bs.guideBookingText}`,
        ]),
        blBlock(bs.pricingTitle, [bs.pricingIntro, bs.pricingSeasons, bs.pricingFuelNote]),
        blBlock(bs.experiencesTitle, [
          `${bs.expSnorkelTitle}: ${bs.expSnorkelDesc}`,
          `${bs.expSunsetTitle}: ${bs.expSunsetDesc}`,
          `${bs.expTossaTitle}: ${bs.expTossaDesc}`,
          `${bs.expFishingTitle}: ${bs.expFishingDesc}`,
        ]),
        blBlock(bs.servicesTitle, [bs.portAmenities, bs.freeParking, bs.fuelStation, bs.restaurants, bs.nauticalShops]),
        blBlock(bs.howToGet, [bs.fromBarcelona, bs.fromGirona, bs.fromFrance, bs.publicTransport]),
        blFaqHtml,
        `<p><a href="https://wa.me/34611500372">${esc(blSub(bs.ctaButton))}</a></p>`,
      ].filter(Boolean).join("\n");
      return { meta, jsonLd: { "@context": "https://schema.org", "@graph": [service, destination, faq, breadcrumb] }, availableLanguages, bodyFallback: blanesBodyFallback };
    }

    // /alquiler-barcos-lloret-de-mar - TouristDestination + FAQPage for Lloret
    else if (metaKey === "/alquiler-barcos-lloret-de-mar") {
      const destination = {
        "@type": "TouristDestination",
        name: isEn ? "Boat Trip to Lloret de Mar from Blanes" : "Excursion en Barco a Lloret de Mar desde Blanes",
        description: isEn
          ? "Sail from Blanes to Lloret de Mar and discover stunning coves and beaches along the Costa Brava coastline."
          : "Navega desde Blanes hasta Lloret de Mar y descubre calas y playas impresionantes a lo largo de la costa de la Costa Brava.",
        url: `${BASE_URL}/alquiler-barcos-lloret-de-mar`,
        touristType: [
          { "@type": "Audience", audienceType: isEn ? "Nautical tourists" : "Turistas náuticos" },
          { "@type": "Audience", audienceType: isEn ? "Beach lovers" : "Amantes de la playa" },
          { "@type": "Audience", audienceType: isEn ? "Families with children" : "Familias con ninos" },
        ],
        geo: { "@type": "GeoCoordinates", latitude: 41.6994, longitude: 2.8455 },
        containedInPlace: {
          "@type": "Place",
          name: "Lloret de Mar",
          sameAs: "https://en.wikipedia.org/wiki/Lloret_de_Mar",
          containedInPlace: GEO_HIERARCHY.containedInPlace,
        },
        includesAttraction: [
          { "@type": "TouristAttraction", name: "Platja de Fenals" },
          { "@type": "TouristAttraction", name: "Cala Banys" },
          { "@type": "TouristAttraction", name: "Santa Cristina Beach" },
          { "@type": "TouristAttraction", name: "Cala Boadella" },
          { "@type": "TouristAttraction", name: "Jardines de Santa Clotilde", sameAs: "https://en.wikipedia.org/wiki/Gardens_of_Santa_Clotilde" },
        ],
      };
      const faq = {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: isEn ? "How long does it take to reach Lloret de Mar by boat from Blanes?" : "Cuanto se tarda en llegar a Lloret de Mar en barco desde Blanes?",
            acceptedAnswer: { "@type": "Answer", text: isEn
              ? eraCopy("About 25 minutes from Blanes Port to Fenals Beach (south Lloret) with a license-free boat. It's one of our most popular routes.", "About 25 minutes from Blanes Port to Santa Cristina and Sa Boadella (south Lloret) by powerboat. It's one of our most popular routes.")
              : eraCopy("Unos 25 minutos desde el Puerto de Blanes hasta Playa de Fenals (sur de Lloret) con barco sin licencia. Es una de nuestras rutas mas populares.", "Unos 25 minutos desde el Puerto de Blanes hasta Santa Cristina y Sa Boadella (sur de Lloret) en lancha. Es una de nuestras rutas mas populares.") },
          },
          {
            "@type": "Question",
            name: eraCopy(isEn ? "Can I reach Lloret de Mar with a license-free boat?" : "Puedo llegar a Lloret de Mar con un barco sin licencia?", isEn ? "Do I need a licence to reach Lloret de Mar by boat?" : "Necesito licencia para llegar a Lloret de Mar en barco?"),
            acceptedAnswer: { "@type": "Answer", text: eraCopy(isEn
              ? "Yes! License-free boats reach the south Lloret coast within the 2-mile zone: Santa Cristina, Sa Boadella and Playa de Fenals. Cala Banys and Lloret town beach lie north of Fenals, licensed boats only."
              : "Si! Los barcos sin licencia llegan a la costa sur de Lloret dentro de la zona de 2 millas: Santa Cristina, Sa Boadella y Playa de Fenals. Cala Banys y la playa de Lloret centro quedan al norte de Fenals, solo con licencia.", isEn
              ? "To skipper the boat yourself, yes: from 1 October 2026 Spanish law (RD 1188/2025) requires a nautical licence to rent any motorboat. The Licencia de Navegacion, a 1-day course with no exam, is enough for our powerboats, which reach the whole Lloret coast. Without a licence, book the private excursion with skipper."
              : "Para llevar tú el barco, sí: desde el 1 de octubre de 2026 la ley (RD 1188/2025) exige título náutico para alquilar cualquier barco a motor. Basta la Licencia de Navegación, un curso de 1 día sin examen, y con ella nuestras lanchas llegan a toda la costa de Lloret. Sin título, reserva la excursión privada con patrón.") },
          },
          {
            "@type": "Question",
            name: isEn ? "What are the best coves between Blanes and Lloret de Mar?" : "Cuales son las mejores calas entre Blanes y Lloret de Mar?",
            acceptedAnswer: { "@type": "Answer", text: isEn
              ? "The highlights are Cala Sant Francesc, Sa Forcanera, Cala Boadella, and Fenals Beach - all accessible by our boats."
              : "Las mejores son Cala Sant Francesc, Sa Forcanera, Cala Boadella y Playa de Fenals - todas accesibles con nuestros barcos." },
          },
        ],
      };
      const breadcrumb = buildBreadcrumb([homeCrumb, { name: isEn ? "Lloret de Mar by Boat" : "Lloret de Mar en Barco", url: `${BASE_URL}/alquiler-barcos-lloret-de-mar` }]);
      const service = buildLandingService(
        eraCopy(isEn ? "Boat Rental in Lloret de Mar (license-free, from Blanes)" : "Alquiler de Barcos en Lloret de Mar (sin licencia, desde Blanes)", isEn ? "Boat Rental in Lloret de Mar (from Blanes, licence in 1 day or skipper)" : "Alquiler de Barcos en Lloret de Mar (desde Blanes, con titulín o patrón)"),
        eraCopy(isEn
          ? "Sail from Blanes to Lloret de Mar. License-free boats reach Fenals Beach in 25 min (2-mile zone). Licensed boats explore the full Lloret coastline. From 70 EUR/hour, up to 7 people."
          : "Navega desde Blanes hasta Lloret de Mar. Los barcos sin licencia llegan a Playa de Fenals en 25 min (zona de 2 millas). Los barcos con licencia recorren toda la costa de Lloret. Desde 70€/hora, hasta 7 personas.", isEn
          ? "Sail from Blanes to Lloret de Mar. With the Licencia de Navegacion (1-day course) our powerboats reach Santa Cristina in 25 min and explore the full Lloret coastline; without a licence, sail with a skipper. From 175 EUR per 2 hours, up to 7 people."
          : "Navega desde Blanes hasta Lloret de Mar. Con la Licencia de Navegación (curso de 1 día) nuestras lanchas llegan a Santa Cristina en 25 min y recorren toda la costa de Lloret; sin título, sales con patrón. Desde 175€ por 2 horas, hasta 7 personas."),
        getSegmentPriceRange("fleet"),
      );
      const lloretLegacyBody = buildLocationBodyFallback(
        eraCopy(isEn ? "Boat Rental in Lloret de Mar (license-free, from Blanes)" : "Alquiler de Barcos en Lloret de Mar (sin licencia, desde Blanes)", isEn ? "Boat Rental in Lloret de Mar (from Blanes, licence in 1 day or skipper)" : "Alquiler de Barcos en Lloret de Mar (desde Blanes, con titulín o patrón)"),
        eraCopy(isEn
          ? "Sail from Blanes to Lloret de Mar in 25 minutes with a license-free boat (2-mile zone reaches Fenals Beach). Licensed boats explore the full Lloret coastline including Cala Banys and Santa Cristina. Rentals from 70€/hour, up to 7 people, fuel included on license-free boats."
          : "Navega desde Blanes a Lloret de Mar en 25 minutos con barco sin licencia (la zona de 2 millas llega a Playa de Fenals). Los barcos con licencia recorren toda la costa de Lloret incluyendo Cala Banys y Santa Cristina. Alquileres desde 70€/hora, hasta 7 personas, gasolina incluida en barcos sin licencia.", isEn
          ? "Sail from Blanes to Lloret de Mar in about 25 minutes. From 1 October 2026 you rent with the Licencia de Navegacion, a 1-day course with no exam, and our powerboats explore the full Lloret coastline including Cala Banys and Santa Cristina; without a licence, sail with a skipper. Rentals from 175€ per 2 hours, up to 7 people, fuel charged separately."
          : "Navega desde Blanes a Lloret de Mar en unos 25 minutos. Desde el 1 de octubre de 2026 alquilas con la Licencia de Navegación, un curso de 1 día sin examen, y nuestras lanchas recorren toda la costa de Lloret incluyendo Cala Banys y Santa Cristina; sin título, sales con patrón. Alquileres desde 175€ por 2 horas, hasta 7 personas, gasolina aparte."),
        isEn
          ? [
              "Cala Sant Francesc — golden-sand cove under Marimurtra gardens",
              "Cala Santa Cristina — family-friendly sandy beach",
              "Cala Sa Boadella — semi-virgin pine cove",
              eraCopy("Playa de Fenals — northern legal limit for license-free boats", "Playa de Fenals: wide sandy beach in south Lloret"),
              "Sa Forcanera cove — snorkel paradise on the way",
            ]
          : [
              "Cala Sant Francesc — cala de arena dorada bajo los jardines de Marimurtra",
              "Cala Santa Cristina — playa de arena familiar",
              "Cala Sa Boadella — cala semi-virgen con pinos",
              eraCopy("Playa de Fenals — límite norte legal para barcos sin licencia", "Playa de Fenals: gran playa de arena al sur de Lloret"),
              "Cala Sa Forcanera — paraíso del snorkel en la ruta",
            ],
        isEn ? "Book via WhatsApp +34 611 500 372" : "Reserva por WhatsApp +34 611 500 372",
      );
      const lpLloret = (I18N_BY_LANG[lang] ?? i18nEs).locationPages.lloret;
      const lloretBodyFallback = await townBody(
        {
          heading: lpLloret.hero.title,
          summary: lpLloret.hero.subtitle,
          blocks: lloretBlocks(lpLloret.sections ?? {}),
          faqItems: lpLloret.faqItems,
          cta: lpLloret.sections?.ctaButton,
          links: TOWN_LINKS.filter((k) => k !== "lloret"),
        },
        lloretLegacyBody,
      );
      // La oficina de Carabela también para los crawlers: es la página que responde a
      // "alquiler barco Lloret" y la IA tiene que leer que se reserva en Lloret y se sale de Blanes.
      const lloretBodyWithOffice = `${lloretBodyFallback}\n${coastrentOfficeHtml("landing-lloret")}`;
      return { meta, jsonLd: { "@context": "https://schema.org", "@graph": [service, destination, faq, breadcrumb] }, availableLanguages, bodyFallback: lloretBodyWithOffice };
    }

    // /alquiler-barcos-tossa-de-mar - TouristDestination + FAQPage for Tossa
    else if (metaKey === "/alquiler-barcos-tossa-de-mar") {
      const destination = {
        "@type": "TouristDestination",
        name: isEn ? "Boat Trip to Tossa de Mar from Blanes" : "Excursion en Barco a Tossa de Mar desde Blanes",
        description: isEn
          ? "Sail from Blanes to Tossa de Mar in 30-45 min. Discover the medieval Vila Vella, stunning cliffs, and hidden coves."
          : "Navega desde Blanes hasta Tossa de Mar en 30-45 min. Descubre la Vila Vella medieval, acantilados impresionantes y calas escondidas.",
        url: `${BASE_URL}/alquiler-barcos-tossa-de-mar`,
        touristType: [
          { "@type": "Audience", audienceType: isEn ? "Nautical tourists" : "Turistas náuticos" },
          { "@type": "Audience", audienceType: isEn ? "History enthusiasts" : "Entusiastas de la historia" },
          { "@type": "Audience", audienceType: isEn ? "Adventure seekers" : "Buscadores de aventura" },
        ],
        geo: { "@type": "GeoCoordinates", latitude: 41.7196, longitude: 2.9313 },
        containedInPlace: {
          "@type": "Place",
          name: "Tossa de Mar",
          sameAs: "https://en.wikipedia.org/wiki/Tossa_de_Mar",
          containedInPlace: GEO_HIERARCHY.containedInPlace,
        },
        includesAttraction: [
          { "@type": "TouristAttraction", name: "Vila Vella de Tossa de Mar", sameAs: "https://en.wikipedia.org/wiki/Vila_Vella" },
          { "@type": "TouristAttraction", name: "Platja Gran de Tossa" },
          { "@type": "TouristAttraction", name: "Cala Pola" },
          { "@type": "TouristAttraction", name: "Cala Giverola" },
          { "@type": "TouristAttraction", name: "Faro de Tossa de Mar" },
        ],
      };
      // Native-language copy: hero, sections and FAQ come from t.locationPages.tossa (8 locales),
      // the same source and {var} interpolation the client page renders, so SSR and hydrated
      // DOM say the same thing (the hardcoded es/en FAQ here claimed "1 hour" and a licence-free zone).
      const tossa = (I18N_BY_LANG[lang] ?? i18nEs).locationPages.tossa;
      let tossaVars: FaqVars;
      try {
        tossaVars = computeFaqVars(await storage.getAllBoats());
      } catch {
        tossaVars = computeFaqVars(undefined); // static catalog fallbacks
      }
      const tossaFaq = (tossa.faqItems ?? []).map((item) => ({
        q: substituteFaqVars(item.question, tossaVars),
        a: substituteFaqVars(item.answer, tossaVars),
      }));
      const faq = {
        "@type": "FAQPage",
        mainEntity: tossaFaq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      };
      const breadcrumb = buildBreadcrumb([homeCrumb, { name: isEn ? "Tossa de Mar by Boat" : "Tossa de Mar en Barco", url: `${BASE_URL}/alquiler-barcos-tossa-de-mar` }]);
      const ts: Record<string, string> = tossa.sections ?? {};
      const service = buildLandingService(
        tossa.hero.title,
        tossa.hero.subtitle,
        getSegmentPriceRange("licensed"),
      );
      const plainText = (html: string) => html.replace(/<[^>]+>/g, "");
      const tossaBullets = [
        tossa.hero.badgeFrom,
        tossa.hero.badgeTime,
        `${ts.jewelCostaBrava}: ${ts.jewelCostaBravaDesc}`,
        `${ts.historicHeritage}: ${ts.historicHeritageDesc}`,
        `${ts.paradisiacalCoves}: ${ts.paradisiacalCovesDesc}`,
        `${ts.panoramicNavigation}: ${ts.panoramicNavigationDesc}`,
        `${ts.warningTitle}: ${plainText(substituteFaqVars(ts.warningBody, tossaVars))}`,
        `${ts.recommendedRoute}: ${ts.recommendedRouteDesc}`,
        `${ts.bestSeason}: ${ts.bestSeasonDesc}`,
      ];
      const tossaFaqHtml = tossaFaq.map((f) => `<h2>${esc(f.q)}</h2>\n<p>${esc(f.a)}</p>`).join("\n");
      const tossaBodyFallback = `${buildLocationBodyFallback(tossa.hero.title, tossa.hero.subtitle, tossaBullets, ts.ctaButton, internalLinksHtml(lang, ["licensed", "captained", "titulin", "pricing", "blanes"]))}\n${tossaFaqHtml}`;
      return { meta, jsonLd: { "@context": "https://schema.org", "@graph": [service, destination, faq, breadcrumb] }, availableLanguages, bodyFallback: tossaBodyFallback };
    }

    // /alquiler-barcos-malgrat-de-mar - TouristDestination + FAQPage
    else if (metaKey === "/alquiler-barcos-malgrat-de-mar") {
      const destination = {
        "@type": "TouristDestination",
        name: isEn ? "Boat Rental near Malgrat de Mar" : "Alquiler de Barcos cerca de Malgrat de Mar",
        description: isEn
          ? "Rent boats from Blanes Port, just 10 minutes by car from Malgrat de Mar. " + eraCopy("License-free boats from 70 EUR/hour with fuel included.", POST_ERA_TOWN.offerEn)
          : "Alquila barcos desde el Puerto de Blanes, a solo 10 minutos en coche de Malgrat de Mar. " + eraCopy("Barcos sin licencia desde 70 EUR/hora con gasolina incluida.", POST_ERA_TOWN.offerEs),
        url: `${BASE_URL}/alquiler-barcos-malgrat-de-mar`,
        touristType: [
          { "@type": "Audience", audienceType: isEn ? "Family tourists" : "Turistas familiares" },
          { "@type": "Audience", audienceType: isEn ? "Beach holiday makers" : "Turistas de playa" },
        ],
        geo: { "@type": "GeoCoordinates", latitude: 41.6458, longitude: 2.7419 },
        containedInPlace: {
          "@type": "Place",
          name: "Malgrat de Mar",
          sameAs: "https://en.wikipedia.org/wiki/Malgrat_de_Mar",
          containedInPlace: { "@type": "Place", name: "Costa Brava", containedInPlace: { "@type": "Place", name: "Catalonia, Spain" } },
        },
        includesAttraction: [
          { "@type": "TouristAttraction", name: "Playa de Malgrat de Mar" },
          { "@type": "TouristAttraction", name: "Parc Francesc Macià" },
          { "@type": "TouristAttraction", name: "Paseo Marítimo de Malgrat" },
        ],
      };
      // Prose prices below say "70 EUR" on purpose: applyFleetStatsToText()
      // rewrites the catalog baseline to the live fleet floor at serve time.
      const service = buildLandingService(
        isEn ? "Boat Rental for Malgrat de Mar (from Blanes Port)" : "Alquiler de Barcos para Malgrat de Mar (desde el Puerto de Blanes)",
        isEn
          ? eraCopy("License-free and licensed boat rental for ", "Boat rental for ") + "Malgrat de Mar visitors. Departures from Blanes Port, 8 km away (10 min by car, 5 min by R1 train). " + eraCopy("License-free boats from 70 EUR/hour with fuel included.", POST_ERA_TOWN.offerEn)
          : eraCopy("Alquiler de barcos sin licencia y con licencia para ", "Alquiler de barcos para ") + "visitantes de Malgrat de Mar. Salidas desde el Puerto de Blanes, a 8 km (10 min en coche, 5 min en tren R1). " + eraCopy("Barcos sin licencia desde 70 EUR/hora con gasolina incluida.", POST_ERA_TOWN.offerEs),
        getSegmentPriceRange("fleet"),
      );
      const faq = {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: isEn ? "How far is Malgrat de Mar from Blanes Port?" : "A cuanta distancia esta Malgrat de Mar del Puerto de Blanes?",
            acceptedAnswer: { "@type": "Answer", text: isEn
              ? "Malgrat de Mar is just 8 km (10 minutes by car) from Blanes Port. You can also take the RENFE R1 train (5 minutes)."
              : "Malgrat de Mar esta a solo 8 km (10 minutos en coche) del Puerto de Blanes. Tambien puedes tomar el tren RENFE R1 (5 minutos)." },
          },
          {
            "@type": "Question",
            name: isEn ? "How much does it cost to rent a boat from Blanes?" : "¿Cuánto cuesta alquilar un barco desde Blanes?",
            acceptedAnswer: { "@type": "Answer", text: isEn
              ? eraCopy("Boat rental starts from 70 EUR per hour with fuel included. No license needed for boats up to 15 HP.", POST_ERA_TOWN.priceEn)
              : eraCopy("El alquiler de barco empieza desde 70 EUR por hora con gasolina incluida. No se necesita licencia para barcos de hasta 15 CV.", POST_ERA_TOWN.priceEs) },
          },
          {
            "@type": "Question",
            name: isEn ? "Do I need a boating license?" : "Necesito licencia de navegacion?",
            acceptedAnswer: { "@type": "Answer", text: isEn
              ? eraCopy("No! We offer license-free boats that anyone over 18 can operate. We provide 15 minutes of training before departure.", POST_ERA_TOWN.licenceEn)
              : eraCopy("No! Ofrecemos barcos sin licencia que cualquier mayor de 18 anos puede manejar. Damos 15 minutos de formacion antes de zarpar.", POST_ERA_TOWN.licenceEs) },
          },
        ],
      };
      const breadcrumb = buildBreadcrumb([homeCrumb, { name: isEn ? "Boats near Malgrat de Mar" : "Barcos cerca de Malgrat de Mar", url: `${BASE_URL}/alquiler-barcos-malgrat-de-mar` }]);
      const lpMalgrat = (I18N_BY_LANG[lang] ?? i18nEs).locationPages.malgrat;
      const secMalgrat = lpMalgrat?.sections;
      const legacyBody = buildTownBody(
        lpMalgrat?.hero?.title ?? destination.name,
        lpMalgrat?.hero?.subtitle ?? destination.description,
        ([
          [secMalgrat?.closestPort, secMalgrat?.closestPortDesc],
          [secMalgrat?.varietyBoats, secMalgrat?.varietyBoatsDesc],
          [secMalgrat?.fuelIncluded, secMalgrat?.fuelIncludedDesc],
          [secMalgrat?.noExperience, secMalgrat?.noExperienceDesc],
        ] as Array<[string | undefined, string | undefined]>),
        secMalgrat?.ctaButton ?? (isEn ? "Book via WhatsApp" : "Reserva por WhatsApp"),
      );
      const bodyFallback = await townBody({ heading: lpMalgrat?.hero?.title ?? destination.name, summary: lpMalgrat?.hero?.subtitle ?? destination.description, blocks: townBlocksA(secMalgrat ?? {}), faqItems: lpMalgrat?.faqItems, cta: secMalgrat?.ctaButton, links: TOWN_LINKS }, legacyBody);
      return { meta, jsonLd: { "@context": "https://schema.org", "@graph": [service, destination, faq, breadcrumb] }, availableLanguages, bodyFallback };
    }

    // /alquiler-barcos-santa-susanna - TouristDestination + FAQPage
    else if (metaKey === "/alquiler-barcos-santa-susanna") {
      const destination = {
        "@type": "TouristDestination",
        name: isEn ? "Boat Rental near Santa Susanna" : "Alquiler de Barcos cerca de Santa Susanna",
        description: isEn
          ? "Rent boats from Blanes Port, just 15 minutes by car from Santa Susanna. " + eraCopy("License-free boats from 70 EUR/hour with fuel included.", POST_ERA_TOWN.offerEn)
          : "Alquila barcos desde el Puerto de Blanes, a solo 15 minutos en coche de Santa Susanna. " + eraCopy("Barcos sin licencia desde 70 EUR/hora con gasolina incluida.", POST_ERA_TOWN.offerEs),
        url: `${BASE_URL}/alquiler-barcos-santa-susanna`,
        touristType: [
          { "@type": "Audience", audienceType: isEn ? "Resort tourists" : "Turistas de resort" },
          { "@type": "Audience", audienceType: isEn ? "Families with children" : "Familias con ninos" },
        ],
        geo: { "@type": "GeoCoordinates", latitude: 41.6332, longitude: 2.7133 },
        containedInPlace: {
          "@type": "Place",
          name: "Santa Susanna",
          sameAs: "https://en.wikipedia.org/wiki/Santa_Susanna",
          containedInPlace: { "@type": "Place", name: "Costa Brava", containedInPlace: { "@type": "Place", name: "Catalonia, Spain" } },
        },
        includesAttraction: [
          { "@type": "TouristAttraction", name: "Playa de Santa Susanna" },
          { "@type": "TouristAttraction", name: "Castell de Can Rates" },
        ],
      };
      const service = buildLandingService(
        isEn ? "Boat Rental and Boat Trips for Santa Susanna (from Blanes Port)" : "Alquiler de Barcos y Paseos en Barco para Santa Susanna (desde el Puerto de Blanes)",
        isEn
          ? eraCopy("Rent a license-free boat and drive it yourself, or book the captained private excursion for a boat trip without driving. Departures from Blanes Port, 12 km from Santa Susanna (15 min by car, 10 min by R1 train). From 70 EUR/hour with fuel included.", "Rent a powerboat with the Licencia de Navegacion (1-day course, no exam) and drive it yourself, or book the captained private excursion for a boat trip without driving. Departures from Blanes Port, 12 km from Santa Susanna (15 min by car, 10 min by R1 train). From 175 EUR per 2 hours, fuel charged separately.")
          : eraCopy("Alquila un barco sin licencia y pilótalo tú, o reserva la excursión privada con patrón para un paseo en barco sin conducir. Salidas desde el Puerto de Blanes, a 12 km de Santa Susanna (15 min en coche, 10 min en tren R1). Desde 70 EUR/hora con gasolina incluida.", "Alquila una lancha con la Licencia de Navegación (curso de 1 día, sin examen) y pilótala tú, o reserva la excursión privada con patrón para un paseo en barco sin conducir. Salidas desde el Puerto de Blanes, a 12 km de Santa Susanna (15 min en coche, 10 min en tren R1). Desde 175 EUR por 2 horas, gasolina aparte."),
        getSegmentPriceRange("fleet"),
      );
      const faq = {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: isEn ? "How far is Santa Susanna from Blanes Port?" : "A cuanta distancia esta Santa Susanna del Puerto de Blanes?",
            acceptedAnswer: { "@type": "Answer", text: isEn
              ? "Santa Susanna is 12 km (15 minutes by car) from Blanes Port. The RENFE R1 train takes 10 minutes."
              : "Santa Susanna esta a 12 km (15 minutos en coche) del Puerto de Blanes. El tren RENFE R1 tarda 10 minutos." },
          },
          {
            "@type": "Question",
            name: isEn ? "How much does it cost to rent a boat from Blanes?" : "¿Cuánto cuesta alquilar un barco desde Blanes?",
            acceptedAnswer: { "@type": "Answer", text: isEn
              ? eraCopy("From 70 EUR per hour with fuel included. License-free boats available for up to 7 passengers.", POST_ERA_TOWN.priceEn)
              : eraCopy("Desde 70 EUR por hora con gasolina incluida. Barcos sin licencia disponibles para hasta 7 pasajeros.", POST_ERA_TOWN.priceEs) },
          },
          {
            "@type": "Question",
            name: isEn ? "Do I need a boating license?" : "Necesito licencia de navegacion?",
            acceptedAnswer: { "@type": "Answer", text: isEn
              ? eraCopy("No license needed! Our boats up to 15 HP can be operated by anyone over 18. Training included.", POST_ERA_TOWN.licenceEn)
              : eraCopy("No se necesita licencia! Nuestros barcos de hasta 15 CV pueden ser manejados por cualquier mayor de 18 anos. Formacion incluida.", POST_ERA_TOWN.licenceEs) },
          },
        ],
      };
      const breadcrumb = buildBreadcrumb([homeCrumb, { name: isEn ? "Boats near Santa Susanna" : "Barcos cerca de Santa Susanna", url: `${BASE_URL}/alquiler-barcos-santa-susanna` }]);
      const lpSanta = (I18N_BY_LANG[lang] ?? i18nEs).locationPages.santaSusanna;
      const secSanta = lpSanta?.sections;
      const legacyBody = buildTownBody(
        lpSanta?.hero?.title ?? destination.name,
        lpSanta?.hero?.subtitle ?? destination.description,
        ([
          [secSanta?.closestPort, secSanta?.closestPortDesc],
          [secSanta?.varietyBoats, secSanta?.varietyBoatsDesc],
          [secSanta?.fuelIncluded, secSanta?.fuelIncludedDesc],
          [secSanta?.noExperience, secSanta?.noExperienceDesc],
        ] as Array<[string | undefined, string | undefined]>),
        secSanta?.ctaButton ?? (isEn ? "Book via WhatsApp" : "Reserva por WhatsApp"),
      );
      const bodyFallback = await townBody({ heading: lpSanta?.hero?.title ?? destination.name, summary: lpSanta?.hero?.subtitle ?? destination.description, blocks: townBlocksA(secSanta ?? {}), faqItems: lpSanta?.faqItems, cta: secSanta?.ctaButton, links: TOWN_LINKS }, legacyBody);
      return { meta, jsonLd: { "@context": "https://schema.org", "@graph": [service, destination, faq, breadcrumb] }, availableLanguages, bodyFallback };
    }

    // /alquiler-barcos-calella - TouristDestination + FAQPage
    else if (metaKey === "/alquiler-barcos-calella") {
      const destination = {
        "@type": "TouristDestination",
        name: isEn ? "Boat Rental near Calella" : "Alquiler de Barcos cerca de Calella",
        description: isEn
          ? "Rent boats from Blanes Port, just 20 minutes by car from Calella. " + eraCopy("License-free boats from 70 EUR/hour with fuel included.", POST_ERA_TOWN.offerEn)
          : "Alquila barcos desde el Puerto de Blanes, a solo 20 minutos en coche de Calella. " + eraCopy("Barcos sin licencia desde 70 EUR/hora con gasolina incluida.", POST_ERA_TOWN.offerEs),
        url: `${BASE_URL}/alquiler-barcos-calella`,
        touristType: [
          { "@type": "Audience", audienceType: isEn ? "Beach tourists" : "Turistas de playa" },
          { "@type": "Audience", audienceType: isEn ? "Cultural tourists" : "Turistas culturales" },
        ],
        geo: { "@type": "GeoCoordinates", latitude: 41.6136, longitude: 2.6545 },
        disambiguatingDescription: isEn
          ? "Calella in the Maresme, Barcelona province (R1 train line) — not Calella de Palafrugell, a different village about 60 km further north on the Costa Brava."
          : "Calella del Maresme, provincia de Barcelona (línea de tren R1), no Calella de Palafrugell, un pueblo distinto unos 60 km más al norte en la Costa Brava.",
        containedInPlace: {
          "@type": "Place",
          name: "Calella",
          sameAs: "https://en.wikipedia.org/wiki/Calella",
          containedInPlace: { "@type": "Place", name: "Maresme", containedInPlace: { "@type": "Place", name: "Catalonia, Spain" } },
        },
        includesAttraction: [
          { "@type": "TouristAttraction", name: "Playa Gran de Calella" },
          { "@type": "TouristAttraction", name: "Faro de Calella" },
          { "@type": "TouristAttraction", name: "Parc Dalmau" },
        ],
      };
      const service = buildLandingService(
        isEn ? "Boat Rental for Calella, Maresme (from Blanes Port)" : "Alquiler de Barcos para Calella, Maresme (desde el Puerto de Blanes)",
        isEn
          ? eraCopy("License-free and licensed boat rental for ", "Boat rental for ") + "visitors staying in Calella (Maresme, Barcelona province). Departures from Blanes Port, 17 km away (20 min by car, 15 min by R1 train). " + eraCopy("License-free boats from 70 EUR/hour with fuel included.", POST_ERA_TOWN.offerEn)
          : eraCopy("Alquiler de barcos sin licencia y con licencia para ", "Alquiler de barcos para ") + "visitantes alojados en Calella (Maresme, provincia de Barcelona). Salidas desde el Puerto de Blanes, a 17 km (20 min en coche, 15 min en tren R1). " + eraCopy("Barcos sin licencia desde 70 EUR/hora con gasolina incluida.", POST_ERA_TOWN.offerEs),
        getSegmentPriceRange("fleet"),
      );
      const faq = {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: isEn ? "How far is Calella from Blanes Port?" : "A cuanta distancia esta Calella del Puerto de Blanes?",
            acceptedAnswer: { "@type": "Answer", text: isEn
              ? "Calella is 17 km (20 minutes by car via the C-32) from Blanes Port. The RENFE R1 train takes 15 minutes."
              : "Calella esta a 17 km (20 minutos en coche por la C-32) del Puerto de Blanes. El tren RENFE R1 tarda 15 minutos." },
          },
          {
            "@type": "Question",
            name: isEn ? "How much does it cost to rent a boat?" : "¿Cuánto cuesta alquilar un barco?",
            acceptedAnswer: { "@type": "Answer", text: isEn
              ? eraCopy("Boat rental starts from 70 EUR per hour with fuel included. No license required for boats up to 15 HP.", POST_ERA_TOWN.priceEn)
              : eraCopy("El alquiler empieza desde 70 EUR por hora con gasolina incluida. No se necesita licencia para barcos de hasta 15 CV.", POST_ERA_TOWN.priceEs) },
          },
          {
            "@type": "Question",
            name: isEn ? "Do I need a boating license?" : "Necesito licencia de navegacion?",
            acceptedAnswer: { "@type": "Answer", text: isEn
              ? eraCopy("No! We have license-free boats for anyone over 18. 15 minutes of training included before departure.", POST_ERA_TOWN.licenceEn)
              : eraCopy("No! Tenemos barcos sin licencia para cualquier mayor de 18 anos. 15 minutos de formacion incluidos antes de zarpar.", POST_ERA_TOWN.licenceEs) },
          },
          {
            "@type": "Question",
            name: isEn ? "Is this Calella de Palafrugell?" : "¿Es Calella de Palafrugell?",
            acceptedAnswer: { "@type": "Answer", text: isEn
              ? "No. We serve Calella in the Maresme (Barcelona province, on the R1 train line, next to Pineda de Mar and Santa Susanna). Calella de Palafrugell is a different village about 60 km further north on the Costa Brava."
              : "No. Servimos a Calella del Maresme (provincia de Barcelona, en la línea de tren R1, junto a Pineda de Mar y Santa Susanna). Calella de Palafrugell es un pueblo distinto, unos 60 km más al norte en la Costa Brava." },
          },
        ],
      };
      const breadcrumb = buildBreadcrumb([homeCrumb, { name: isEn ? "Boats near Calella" : "Barcos cerca de Calella", url: `${BASE_URL}/alquiler-barcos-calella` }]);
      const lpCalella = (I18N_BY_LANG[lang] ?? i18nEs).locationPages.calella;
      const secCalella = lpCalella?.sections;
      const legacyBody = buildTownBody(
        lpCalella?.hero?.title ?? destination.name,
        lpCalella?.hero?.subtitle ?? destination.description,
        ([
          [secCalella?.closestPort, secCalella?.closestPortDesc],
          [secCalella?.varietyBoats, secCalella?.varietyBoatsDesc],
          [secCalella?.fuelIncluded, secCalella?.fuelIncludedDesc],
          [secCalella?.noExperience, secCalella?.noExperienceDesc],
        ] as Array<[string | undefined, string | undefined]>),
        secCalella?.ctaButton ?? (isEn ? "Book via WhatsApp" : "Reserva por WhatsApp"),
      );
      const bodyFallback = await townBody({ heading: lpCalella?.hero?.title ?? destination.name, summary: lpCalella?.hero?.subtitle ?? destination.description, blocks: townBlocksA(secCalella ?? {}), faqItems: lpCalella?.faqItems, cta: secCalella?.ctaButton, links: TOWN_LINKS }, legacyBody);
      return { meta, jsonLd: { "@context": "https://schema.org", "@graph": [service, destination, faq, breadcrumb] }, availableLanguages, bodyFallback };
    }

    // /barcos-sin-licencia - ItemList of license-free boats (dynamic from DB)
    else if (metaKey === "/barcos-sin-licencia") {
      const allBoats = await loadLandingBoats();
      const noLicenseBoats = allBoats
        // The captained excursion and the jet ski / eFoil rows also carry
        // requiresLicense=false in the DB: they are not self-drive licence-free boats.
        .filter(b => b.isActive && !b.requiresLicense && !isCaptainedBoat(b.id) && !isJetSkiProduct(b.id))
        .map(b => {
          const seasons = b.pricing ? Object.values(b.pricing) as Array<{ prices?: Record<string, number> }> : [];
          const prices = seasons.flatMap(s => s?.prices ? Object.values(s.prices) : []);
          const minPrice = prices.length > 0 ? String(Math.min(...prices)) : "70";
          return { id: b.id, name: b.name, capacity: b.capacity, price: minPrice };
        });
      const itemList = {
        "@type": "ItemList",
        "@id": `${BASE_URL}/barcos-sin-licencia#itemlist`,
        name: eraCopy(
          isEn ? "License-Free Boats in Blanes" : "Barcos Sin Licencia en Blanes",
          isEn ? "Small boats in Blanes (titulín required from October 2026)" : "Barcos pequeños en Blanes (con titulín desde octubre de 2026)",
        ),
        description: eraCopy(
          isEn
            ? "5 license-free boats available for rent in Blanes, Costa Brava. No qualification needed, up to 15 HP."
            : "5 barcos sin licencia disponibles para alquilar en Blanes, Costa Brava. No se necesita titulacion, hasta 15 CV.",
          isEn
            ? `${noLicenseBoats.length} small boats (up to 15 HP) for rent in Blanes, Costa Brava. From 1 October 2026 the renter needs the Licencia de Navegación (1-day course, no exam) or sails with a skipper.`
            : `${noLicenseBoats.length} barcos pequeños (hasta 15 CV) para alquilar en Blanes, Costa Brava. Desde el 1 de octubre de 2026 el arrendatario necesita la Licencia de Navegación (curso de 1 día, sin examen) o sale con patrón.`,
        ),
        numberOfItems: noLicenseBoats.length,
        itemListElement: noLicenseBoats.map((boat, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: boat.name,
          url: `${BASE_URL}/barco/${boat.id}`,
          item: {
            "@type": "Product",
            name: boat.name,
            description: eraCopy(
              isEn
                ? `License-free boat for up to ${boat.capacity} people in Blanes`
                : `Barco sin licencia para hasta ${boat.capacity} personas en Blanes`,
              isEn
                ? `Small boat (up to 15 HP) for up to ${boat.capacity} people in Blanes, titulín required`
                : `Barco pequeño (hasta 15 CV) para hasta ${boat.capacity} personas en Blanes, con titulín`,
            ),
            offers: {
              "@type": "Offer",
              priceCurrency: "EUR",
              price: boat.price,
              availability: "https://schema.org/InStock",
              availabilityStarts: `${SEASON_YEAR}-04-01`,
              availabilityEnds: `${SEASON_YEAR}-10-31`,
              priceValidUntil: `${SEASON_YEAR}-10-31`,
              businessFunction: "http://purl.org/goodrelations/v1#LeaseOut",
            },
          },
        })),
      };
      // FAQPage from i18n (mirrors the client's faqItems in category-license-free.tsx,
      // same 9 Q&A in the same order) so SSR and client emit the identical schema in
      // all 8 locales. Falls back to ES when the visitor's locale bundle is missing.
      const cf = (I18N_BY_LANG[lang] ?? i18nEs).categoryLicenseFree!;
      const clfFaqPairs: Array<[string, string]> = [
        [cf.faqWhichBoatQuestion, cf.faqWhichBoatAnswer],
        [cf.faqCarnetQuestion, eraCopy(cf.faqCarnetAnswer, cf.postEraFaqCarnetAnswer ?? cf.faqCarnetAnswer)],
        [cf.faqPriceQuestion, cf.faqPriceAnswer],
        [cf.faqDistanceQuestion, cf.faqDistanceAnswer],
        [cf.faqExperienceQuestion, cf.faqExperienceAnswer],
        [cf.faqGroupSizeQuestion, cf.faqGroupSizeAnswer],
        [cf.faqSpeedQuestion, cf.faqSpeedAnswer],
        [cf.faqChildrenQuestion, cf.faqChildrenAnswer],
        [cf.faqWeatherQuestion, cf.faqWeatherAnswer],
      ];
      // Post-era the client keeps only the licence and weather questions (category-license-free.tsx):
      // the rest described renting these boats without a licence.
      const clfFaqPairsLive = eraCopy(clfFaqPairs, clfFaqPairs.filter(([q]) => q === cf.faqCarnetQuestion || q === cf.faqWeatherQuestion));
      const faqNoLicense = {
        "@type": "FAQPage",
        mainEntity: clfFaqPairsLive.map(([q, a]) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: a },
        })),
      };
      const breadcrumb = buildBreadcrumb([homeCrumb, { name: isEn ? "No License Boats" : "Barcos Sin Licencia", url: `${BASE_URL}/barcos-sin-licencia` }]);
      const service = buildLandingService(
        eraCopy(
          isEn ? "License-Free Boat Rental in Blanes" : "Alquiler de Barcos Sin Licencia en Blanes",
          isEn ? "Small Boat Rental in Blanes (titulín)" : "Alquiler de Barcos Pequeños en Blanes (con titulín)",
        ),
        eraCopy(
          isEn
            ? "5 license-free boats (up to 15 HP) for rent in Blanes, Costa Brava. No qualification needed, anyone 18+ can drive. 15-minute safety briefing included. Fuel, insurance and safety equipment included in price."
            : "5 barcos sin licencia (hasta 15 CV) para alquilar en Blanes, Costa Brava. No se necesita titulación, cualquier persona mayor de 18 años puede conducir. Formación de seguridad de 15 minutos incluida. Gasolina, seguro y equipo de seguridad incluidos en el precio.",
          isEn
            ? `${noLicenseBoats.length} small boats (up to 15 HP) for rent in Blanes, Costa Brava. From 1 October 2026 (RD 1188/2025) the renter needs the Licencia de Navegación, a 1-day course with no exam, or sails with a skipper. 15-minute safety briefing included. Fuel, insurance and safety equipment included in price.`
            : `${noLicenseBoats.length} barcos pequeños (hasta 15 CV) para alquilar en Blanes, Costa Brava. Desde el 1 de octubre de 2026 (RD 1188/2025) el arrendatario necesita la Licencia de Navegación, un curso de un día sin examen, o sale con patrón. Formación de seguridad de 15 minutos incluida. Gasolina, seguro y equipo de seguridad incluidos en el precio.`,
        ),
        getSegmentPriceRange("fleet"),
      );
      // Native-language SSR body so non-ES locales carry unique content (not a
      // Spanish/English ternary) — prerequisite for indexing them. Sourced from
      // the CI-validated category i18n bundle. See translatedStaticPaths.ts.
      // Non-null assertion: CI (validate-translations) guarantees the key in all locales.
      // `cf` is declared above (for faqNoLicense) and reused here.
      const noLicenseBody = buildLocationBodyFallback(
        eraCopy(cf.heroTitle, cf.postEraHeroTitle ?? cf.heroTitle),
        eraCopy(cf.heroDescription, cf.postEraHeroDescription ?? cf.heroDescription),
        // Post-era the "advantages" section is hidden on the client too.
        eraCopy([
          `${cf.freeNavigation} — ${cf.freeNavigationDesc}`,
          `${cf.easyToHandle} — ${cf.easyToHandleDesc}`,
          `${cf.safeLimits} — ${cf.safeLimitsDesc}`,
          `${cf.completeEquipment} — ${cf.completeEquipmentDesc}`,
        ], []),
        eraCopy(cf.ctaButton, cf.postEraCtaButton ?? cf.ctaButton),
        // Never links itself; the titulín pillar and the school come with the post-era notice below.
        internalLinksHtml(lang, ["licensed", "captained", "pricing", "boatClub"]),
      );
      // Post-era: the crawler body also carries what changed and where to get the titulín
      // (the pillar in every language, the sister school only where it speaks the language).
      const schoolSmall = eraCopy(null, escolaNauticaHandoff(lang, "category-small"));
      const postEraNotice = eraCopy("", `
<h2>${esc(cf.postEraNoticeTitle ?? "")}</h2>
<p>${esc(cf.postEraNoticeBody ?? "")}</p>
<p><a href="${esc(getLocalizedPath("navigationLicense", lang))}">${esc(cf.postEraNoticeLink ?? "")}</a></p>
${schoolSmall ? `<p><a href="${esc(schoolSmall.url)}" rel="noopener">${esc(schoolSmall.cta)}</a></p>` : ""}`);
      const noLicenseBodyFallback = `${noLicenseBody}\n${postEraNotice}`.trim();
      // Post-era these boats are no longer offered (isPubliclyListed): no Service/Offer markup,
      // mirroring category-license-free.tsx.
      const noLicenseGraph = eraCopy<object[]>([service, itemList, faqNoLicense, breadcrumb], [faqNoLicense, breadcrumb]);
      return { meta, jsonLd: { "@context": "https://schema.org", "@graph": noLicenseGraph }, availableLanguages, bodyFallback: noLicenseBodyFallback };
    }

    // /barcos-con-licencia - self-drive powerboats. Retargeted 2026-08-06 to the
    // vocabulary buyers actually search (lancha / sin patrón / Tossa); FAQPage and
    // HowTo are built FROM the same i18n keys the page renders, so schema and
    // visible content cannot drift.
    else if (metaKey === "/barcos-con-licencia") {
      const allBoatsLic = await loadLandingBoats();
      // The captained excursion also stores requiresLicense (the captain's, not
      // the client's) — keep it out of the self-drive list.
      const licensedBoats = allBoatsLic
        .filter(b => b.isActive && b.requiresLicense && !isCaptainedBoat(b.id))
        .map(b => {
          const seasons = b.pricing ? Object.values(b.pricing) as Array<{ prices?: Record<string, number> }> : [];
          const prices = seasons.flatMap(s => s?.prices ? Object.values(s.prices) : []);
          const minPrice = prices.length > 0 ? String(Math.min(...prices)) : "150";
          return { id: b.id, name: b.name, capacity: b.capacity, price: minPrice };
        });
      const itemList = {
        "@type": "ItemList",
        "@id": `${BASE_URL}${getLocalizedPath("categoryLicensed", lang)}#itemlist`,
        name: isEn ? "Self-Drive Powerboats in Blanes" : "Lanchas Sin Patrón en Blanes",
        description: isEn
          ? `${licensedBoats.length} self-drive powerboats (80-115 HP) for rent in Blanes, Costa Brava. Skipper yourself to Lloret and Tossa de Mar.`
          : `${licensedBoats.length} lanchas sin patrón (80-115 CV) para alquilar en Blanes, Costa Brava. Pilota tú mismo hasta Lloret y Tossa de Mar.`,
        numberOfItems: licensedBoats.length,
        itemListElement: licensedBoats.map((boat, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: boat.name,
          url: `${BASE_URL}/barco/${boat.id}`,
          item: {
            "@type": "Product",
            name: boat.name,
            description: isEn
              ? `Licensed powerboat for up to ${boat.capacity} people in Blanes`
              : `Lancha con licencia para hasta ${boat.capacity} personas en Blanes`,
            offers: {
              "@type": "Offer",
              priceCurrency: "EUR",
              price: boat.price,
              availability: "https://schema.org/InStock",
              availabilityStarts: `${SEASON_YEAR}-04-01`,
              availabilityEnds: `${SEASON_YEAR}-10-31`,
              priceValidUntil: `${SEASON_YEAR}-10-31`,
              businessFunction: "http://purl.org/goodrelations/v1#LeaseOut",
            },
          },
        })),
      };
      // Non-null assertion: CI (validate-translations) guarantees the key in all locales.
      const cl = (I18N_BY_LANG[lang] ?? i18nEs).categoryLicensed!;
      // FAQPage mirrors the 9 questions the page renders visibly (FAQSection),
      // in the visitor's language. Never emit schema without visible content.
      const licFaqPairs: Array<[string, string]> = [
        [cl.faqSinPatronQuestion, cl.faqSinPatronAnswer],
        [cl.faqTossaQuestion, cl.faqTossaAnswer],
        [cl.faqLanchaQuestion, cl.faqLanchaAnswer],
        [cl.faqTitulacionQuestion, cl.faqTitulacionAnswer],
        [cl.faqForeignLicenseQuestion, cl.faqForeignLicenseAnswer],
        [cl.faqPriceQuestion, cl.faqPriceAnswer],
        [cl.faqFuelQuestion, cl.faqFuelAnswer],
        [cl.faqDepositQuestion, cl.faqDepositAnswer],
        [cl.faqWeatherQuestion, cl.faqWeatherAnswer],
      ];
      const faqLicense = {
        "@type": "FAQPage",
        mainEntity: licFaqPairs.map(([q, a]) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: a },
        })),
      };
      const howToSteps = [
        [cl.howToStep1Title, cl.howToStep1Text],
        [cl.howToStep2Title, cl.howToStep2Text],
        [cl.howToStep3Title, cl.howToStep3Text],
        [cl.howToStep4Title, cl.howToStep4Text],
        [cl.howToStep5Title, cl.howToStep5Text],
      ];
      const howTo = {
        "@type": "HowTo",
        name: cl.howToTitle,
        description: cl.howToIntro,
        totalTime: "PT30M",
        estimatedCost: { "@type": "MonetaryAmount", currency: "EUR", value: String(getSegmentPriceRange("licensed").low) },
        supply: [
          { "@type": "HowToSupply", name: isEn ? "Valid boating licence (original document)" : "Titulación náutica en vigor (documento original)" },
          { "@type": "HowToSupply", name: isEn ? "ID and 500€ refundable deposit" : "Documento de identidad y fianza reembolsable de 500€" },
        ],
        step: howToSteps.map(([title, text], i) => ({
          "@type": "HowToStep",
          position: i + 1,
          name: title,
          text,
        })),
      };
      const breadcrumb = buildBreadcrumb([homeCrumb, { name: isEn ? "Self-Drive Powerboats" : "Lanchas Sin Patrón", url: `${BASE_URL}${getLocalizedPath("categoryLicensed", lang)}` }]);
      const service = buildLandingService(
        isEn ? "Self-Drive Powerboat Rental in Blanes" : "Alquiler de Lanchas Sin Patrón en Blanes",
        isEn
          ? "3 self-drive powerboats (80-115 HP) for rent in Blanes, Costa Brava. The Spanish Navigation Licence or an equivalent foreign licence (ICC, EU) is enough. Skipper yourself to Lloret (15 min) and Tossa de Mar (30-45 min). Fuel charged separately."
          : "3 lanchas sin patrón (80-115 CV) para alquilar en Blanes, Costa Brava. Basta la Licencia de Navegación o un título extranjero equivalente (ICC, UE). Pilota tú mismo hasta Lloret (15 min) y Tossa de Mar (30-45 min). Gasolina aparte.",
        getSegmentPriceRange("licensed"),
      );
      const licensedBodyFallback = `
<h1>${esc(cl.heroTitle)}</h1>
<p>${esc(cl.heroDescription)}</p>
${internalLinksHtml(lang, ["captained", "titulin", "boatClub", "pricing", ...LICENSED_BOAT_IDS.map((id): InternalLinkKey => `boat:${id}`), "blanes", "home", "tossa"])}
<h2>${esc(cl.whatAreTitle)}</h2>
${ulHtml([
  `${cl.advancedNavigation}: ${cl.advancedNavigationDesc}`,
  `${cl.greaterFreedom}: ${cl.greaterFreedomDesc}`,
  `${cl.professionalEquipment}: ${cl.professionalEquipmentDesc}`,
  `${cl.superiorPerformance}: ${cl.superiorPerformanceDesc}`,
])}
<p>${esc(cl.synonymsBody)}</p>
<h2>${esc(cl.routeTitle)}</h2>
<p>${esc(cl.routeIntro)}</p>
${ulHtml([cl.routeStopLloret, cl.routeStopSantaCristina, cl.routeStopCanyelles, cl.routeStopTossa])}
<h2>${esc(cl.requirementsTitle)}</h2>
<h3>${esc(cl.acceptedLicenses)}</h3>
${ulHtml([cl.licenciaNavegacion, cl.per, cl.pnb, cl.yachtCaptain, cl.icc, cl.euEquivalent])}
<h3>${esc(cl.additionalRequirements)}</h3>
${ulHtml([cl.minAge, cl.validId, cl.validLicense, cl.deposit, cl.technicalBriefing])}
<h2>${esc(cl.regulationTitle)}</h2>
<p>${esc(cl.regulationIntro)}</p>
<p>${esc(cl.regulationForeign)}</p>
<p>${esc(cl.regulationFuelDeposit)}</p>
<h2>${esc(cl.howToTitle)}</h2>
<p>${esc(cl.howToIntro)}</p>
${olHtml(howToSteps.map(([title, text]) => `${title}: ${text}`))}
${faqSectionHtml((I18N_BY_LANG[lang] ?? i18nEs).faqPreview?.title ?? "FAQ", licFaqPairs)}
<p><a href="https://wa.me/34611500372">${esc(cl.ctaButton)}</a></p>
      `.trim();
      return { meta, jsonLd: { "@context": "https://schema.org", "@graph": [service, itemList, faqLicense, howTo, breadcrumb] }, availableLanguages, bodyFallback: licensedBodyFallback };
    }

    // /alquiler-barco-con-patron - captained private excursion landing. Owner
    // of the "con patrón" query cluster (opposite intent to the self-drive
    // categories). FAQPage and HowTo are built FROM the same i18n keys
    // (captainedPage) the page renders, so schema and visible content cannot
    // drift. Prices in copy come from boatData (excursion-privada: 240-420€).
    else if (metaKey === "/alquiler-barco-con-patron") {
      // Non-null assertion: CI (validate-translations) guarantees the key in all locales.
      const cap = ((I18N_BY_LANG[lang] ?? i18nEs).captainedPage ?? i18nEs.captainedPage)!;
      const faqCaptained = {
        "@type": "FAQPage",
        mainEntity: cap.faq.map(f => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      };
      const howToCaptained = {
        "@type": "HowTo",
        name: cap.howToTitle,
        description: cap.howToIntro,
        totalTime: "PT30M",
        estimatedCost: { "@type": "MonetaryAmount", currency: "EUR", value: String(getSegmentPriceRange("captained").low) },
        supply: [
          { "@type": "HowToSupply", name: isEn ? "ID or passport" : "Documento de identidad o pasaporte" },
          { "@type": "HowToSupply", name: isEn ? "200€ refundable deposit" : "Fianza reembolsable de 200€" },
        ],
        step: cap.howToSteps.map((s, i) => ({
          "@type": "HowToStep",
          position: i + 1,
          name: s.title,
          text: s.text,
        })),
      };
      const breadcrumbCaptained = buildBreadcrumb([homeCrumb, { name: isEn ? "Boat Rental with Skipper" : "Alquiler de Barco con Patrón", url: `${BASE_URL}${getLocalizedPath("categoryCaptained", lang)}` }]);
      const serviceCaptained = buildLandingService(
        isEn ? "Private Captained Boat Excursion in Blanes" : "Excursión Privada en Barco con Patrón en Blanes",
        isEn
          ? "Private boat excursion with a professional skipper from Blanes, Costa Brava: coves and sea caves between Blanes and Tossa de Mar, swim stop included. Up to 6 people aboard a Pacific Craft 625, from 265€/2h. No licence needed; fuel charged separately."
          : "Excursión privada en barco con patrón profesional desde Blanes, Costa Brava: calas y cuevas marinas entre Blanes y Tossa de Mar con parada para nadar. Hasta 6 personas a bordo de una Pacific Craft 625, desde 265€/2h. Sin licencia; combustible aparte.",
        getSegmentPriceRange("captained"),
      );
      const captainedBodyFallback = `
<h1>${esc(cap.heroTitle)}</h1>
<p>${esc(cap.heroDescription)}</p>
${internalLinksHtml(lang, ["licensed", "titulin", "pricing", `boat:${CAPTAINED_BOAT_ID}`, "blanes", "home", "tossa"])}
<h2>${esc(cap.whatIsTitle)}</h2>
<p>${esc(cap.whatIsIntro)}</p>
${ulHtml([
  `${cap.cardSkipperTitle}: ${cap.cardSkipperDesc}`,
  `${cap.cardCovesTitle}: ${cap.cardCovesDesc}`,
  `${cap.cardSwimTitle}: ${cap.cardSwimDesc}`,
  `${cap.cardComfortTitle}: ${cap.cardComfortDesc}`,
])}
<p>${esc(cap.synonymsBody)}</p>
<h2>${esc(cap.routeTitle)}</h2>
<p>${esc(cap.routeIntro)}</p>
${ulHtml(cap.routeStops)}
<p>${esc(cap.routeNote)}</p>
<h2>${esc(cap.includedTitle)}</h2>
${ulHtml(cap.includedItems)}
<h2>${esc(cap.notIncludedTitle)}</h2>
${ulHtml(cap.notIncludedItems)}
<p>${esc(cap.fuelNote)}</p>
<h2>${esc(cap.boatTitle)}</h2>
<p>${esc(cap.boatIntro)}</p>
<h2>${esc(cap.pricingTitle)}</h2>
<p>${esc(cap.pricingIntro)}</p>
<p>${esc(cap.pricingNote)}</p>
<h2>${esc(cap.forWhomTitle)}</h2>
${ulHtml(cap.forWhomItems.map((i) => `${i.title}: ${i.text}`))}
<h2>${esc(cap.howToTitle)}</h2>
<p>${esc(cap.howToIntro)}</p>
${olHtml(cap.howToSteps.map((i) => `${i.title}: ${i.text}`))}
<h2>${esc(cap.vsTitle)}</h2>
<p>${esc(cap.vsIntro)}</p>
<h3>${esc(cap.vsCaptainedTitle)}</h3>
<p>${esc(cap.vsCaptainedText)}</p>
<h3>${esc(cap.vsSelfDriveTitle)}</h3>
<p>${esc(cap.vsSelfDriveText)}</p>
${faqSectionHtml((I18N_BY_LANG[lang] ?? i18nEs).faqPreview?.title ?? "FAQ", cap.faq.map((f): [string, string] => [f.q, f.a]))}
<p><a href="https://wa.me/34611500372">${esc(cap.ctaButton)}</a></p>
      `.trim();
      return { meta, jsonLd: { "@context": "https://schema.org", "@graph": [serviceCaptained, faqCaptained, howToCaptained, breadcrumbCaptained] }, availableLanguages, bodyFallback: captainedBodyFallback };
    }

    // /licencia-navegacion-titulin - Pillar page of the 2026-08 titulín pivot. It had NO
    // branch here, so crawlers without JS got an empty <div id="root"> on the page the whole
    // positioning leans on (production does not prerender; see CLAUDE.md). No Service/offers
    // schema on purpose: the course has no published price and we do not run the school.
    // The sister-school link lives here too, or it would not exist for GPTBot/ClaudeBot.
    else if (metaKey === "/licencia-navegacion-titulin") {
      const nl = (I18N_BY_LANG[lang] ?? i18nEs).navigationLicensePage!;
      const heading = nl.hero.title;
      const summary = nl.hero.subtitle;
      const school = escolaNauticaHandoff(lang, "titulin-course");
      // Internal link to the school's hub (same es/ca/en gate): the course intent lives there now.
      const schoolHub = escolaNauticaHubLinks(lang);
      const faqLicense = {
        "@type": "FAQPage",
        "@id": `${BASE_URL}${metaKey}#faq`,
        mainEntity: nl.faq.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      };
      const breadcrumbLicense = buildBreadcrumb([homeCrumb, { name: heading, url: `${BASE_URL}${metaKey}` }]);
      // The school's expected prices, as on the page (es/ca/en). No Offer node: nothing can be bought.
      const plans = schoolPlansCopy(lang);
      const plansHtml =
        plans && isSchoolHubLang(lang)
          ? `<h2>${esc(plans.title)}</h2>
<p>${esc(plans.lead)}</p>
<ul>
${[plans.solo, plans.duo, plans.group]
  .map(
    (plan, i) =>
      `  <li>${esc(plan.name)}: ${esc(plans.days[0])} ${schoolPrice(lang, SCHOOL_PRICES[i].weekday)}, ${esc(plans.days[1])} ${schoolPrice(lang, SCHOOL_PRICES[i].weekend)}. ${esc(plan.summary)}</li>`
  )
  .join("\n")}
</ul>
<p>${esc(plans.footnote)}</p>`
          : "";
      const licenseBodyFallback = `
<h1>${esc(heading)}</h1>
<p>${esc(summary)}</p>
${internalLinksHtml(lang, ["licensed", "captained", ...LICENSED_BOAT_IDS.map((id): InternalLinkKey => `boat:${id}`), "boatClub", "pricing"])}
<h2>${esc(nl.newRule.title)}</h2>
<p>${esc(nl.newRule.body)}</p>
<p>${esc(nl.newRule.note)}</p>
<h2>${esc(nl.whatIs.title)}</h2>
<p>${esc(nl.whatIs.body)}</p>
<h3>${esc(nl.allows.title)}</h3>
<ul>
${nl.allows.items.map((item) => `  <li>${esc(item)}</li>`).join("\n")}
</ul>
<p>${esc(nl.allows.note)}</p>
<h2>${esc(nl.course.title)}</h2>
<ul>
${nl.course.steps.map((step) => `  <li>${esc(step.title)}: ${esc(step.description)}</li>`).join("\n")}
</ul>
<p>${esc(nl.course.note)}</p>
${school && schoolHub ? `<p>${esc(school.body)} <a href="${esc(schoolHub.url)}">${esc(school.cta)}</a></p>` : ""}
${plansHtml}
<h2>${esc(nl.fleet.title)}</h2>
<p>${esc(nl.fleet.body)}</p>
<h2>${esc(nl.alternative.title)}</h2>
<p>${esc(nl.alternative.body)} <a href="${esc(getLocalizedPath("categoryCaptained", lang))}">${esc(nl.alternative.cta)}</a></p>
<h2>${esc(nl.faqTitle)}</h2>
${nl.faq.map((f) => `<h3>${esc(f.q)}</h3>\n<p>${esc(f.a)}</p>`).join("\n")}
${nl.boatClub ? `<p>${esc(nl.boatClub.text)} <a href="${esc(getLocalizedPath("boatClub", lang))}">${esc(nl.boatClub.cta)}</a></p>` : ""}
<p><a href="https://wa.me/34611500372">${esc(nl.ctaButton ?? nl.hero.title)}</a></p>
      `.trim();
      return { meta, jsonLd: { "@context": "https://schema.org", "@graph": [faqLicense, breadcrumbLicense] }, availableLanguages, bodyFallback: licenseBodyFallback };
    }

    // Escola Nàutica Blanes hub (es/ca/en). JSON-LD is only WebPage + FAQPage + BreadcrumbList (no
    // Service/offers/price/rating and no EducationalOrganization: the school is not authorised and sells
    // nothing). Page, meta, body and schema all read shared/escolaNauticaHub.ts, so they cannot drift.
    else if (metaKey === SCHOOL_HUB_META_KEY && isSchoolHubLang(lang)) {
      const c = escolaNauticaHubCopy(lang)!;
      const li = (items: Array<{ title: string; desc: string }>) =>
        `<ul>\n${items.map((item) => `  <li>${esc(item.title)}: ${esc(item.desc)}</li>`).join("\n")}\n</ul>`;
      const faqHtml = (items: Array<{ q: string; a: string }>, tag: "h3" | "h4") =>
        items.map((f) => `<${tag}>${esc(f.q)}</${tag}>\n<p>${esc(f.a)}</p>`).join("\n");
      const hubBodyFallback = `
<h1>${esc(c.hero.title)}</h1>
<p>${esc(c.hero.subtitle)}</p>
<h2>${esc(c.status.title)}</h2>
<p>${esc(c.status.callout)}</p>
<p>${esc(c.status.body)}</p>
${internalLinksHtml(lang, ["titulin", "home"])}
<h2>${esc(c.course.title)}</h2>
<p>${esc(c.course.intro)}</p>
<ol>
${c.course.steps.map((step) => `  <li>${esc(step.title)}: ${esc(step.text)}</li>`).join("\n")}
</ol>
<h2>${esc(c.prices.title)}</h2>
<table>
<thead><tr><th>${esc(c.prices.planColumn)}</th><th>${esc(c.prices.weekday)}</th><th>${esc(c.prices.weekend)}</th></tr></thead>
<tbody>
${c.prices.plans.map((p, i) => `<tr><th>${esc(p.name)}. ${esc(p.desc)}</th><td>${schoolPrice(lang, SCHOOL_PRICES[i].weekday)}</td><td>${schoolPrice(lang, SCHOOL_PRICES[i].weekend)}</td></tr>`).join("\n")}
</tbody>
</table>
<p>${esc(c.prices.note)}</p>
${li(c.prices.details)}
<p><a href="${esc(escolaNauticaUrl(lang, "hub"))}">${esc(c.prices.siteLink)}</a></p>
<h2>${esc(c.requirements.title)}</h2>
${li(c.requirements.items.map((item) => ({ title: item.title, desc: item.desc })))}
<h2>${esc(c.allows.title)}</h2>
<p>${esc(c.allows.body)} <a href="${esc(getLocalizedPath("navigationLicense", lang))}">${esc(c.allows.pillarLink)}</a></p>
<h2>${esc(c.towns.title)}</h2>
<p>${esc(c.towns.intro)}</p>
${li(c.towns.items)}
<h2>${esc(c.tourists.title)}</h2>
<p>${esc(c.tourists.lead)}</p>
${c.tourists.blocks.map((block) => `<h3>${esc(block.title)}</h3>\n<ul>\n${block.items.map((item) => `  <li>${esc(item)}</li>`).join("\n")}\n</ul>`).join("\n")}
<h2 id="trae-a-un-amigo">${esc(c.program.titleA)} ${esc(c.program.titleB)}</h2>
<p>${esc(c.program.lead)}</p>
<p>${esc(c.program.earlyBird)}</p>
${li(c.program.split)}
<h3>${esc(c.program.howTitle)}</h3>
${c.program.how.map((p) => `<p>${esc(p)}</p>`).join("\n")}
<h3>${esc(c.program.customerTitle)}</h3>
${c.program.customer.map((p) => `<p>${esc(p)}</p>`).join("\n")}
<h3 id="condiciones">${esc(c.program.conditionsTitle)}</h3>
<ul>
${c.program.conditions.map((x) => `  <li>${esc(x)}</li>`).join("\n")}
</ul>
<h3>${esc(c.program.faqTitle)}</h3>
${faqHtml(c.program.faq, "h4")}
<h2>${esc(c.faqTitle)}</h2>
${faqHtml(c.faq, "h3")}
<h2 id="lista-de-espera">${esc(c.form.title)}</h2>
<p>${esc(c.form.intro)}</p>
<p>${esc(c.program.earlyBird)}</p>
<p><a href="#condiciones">${esc(c.program.conditionsTitle)}</a></p>
<h3>${esc(c.dataInfo.title)}</h3>
${li(c.dataInfo.items)}
      `.trim();
      return { meta, jsonLd: { "@context": "https://schema.org", "@graph": schoolHubJsonLd(lang, BASE_URL) }, availableLanguages, bodyFallback: hubBodyFallback };
    }

    // /paseo-atardecer-barco-blanes - Sunset activity. Fase 2 (2026-05-28):
    // i18n-complete in all 8 locales, so emit a native SSR body + register as
    // indexable. Same pattern as the category/location branches above.
    else if (metaKey === "/paseo-atardecer-barco-blanes") {
      const su = (I18N_BY_LANG[lang] ?? i18nEs).activitySunset!;
      const heading = su.heroTitle ?? meta.title;
      const summary = su.heroDescription ?? meta.description;
      const service = buildLandingService(heading, summary, getSegmentPriceRange("fleet"));
      const faq = {
        "@type": "FAQPage",
        mainEntity: su.faqItems.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      };
      const breadcrumb = buildBreadcrumb([homeCrumb, { name: heading, url: `${BASE_URL}${metaKey}` }]);
      const sunsetBodyFallback = activityBody(
        heading,
        summary,
        [
          `${su.whyGoldenHourTitle} — ${su.whyGoldenHourDesc}`,
          `${su.whyPrivateTitle} — ${su.whyPrivateDesc}`,
          `${su.whyAffordableTitle} — ${su.whyAffordableDesc}`,
          `${su.whyTemperatureTitle} — ${su.whyTemperatureDesc}`,
        ],
        su.ctaWhatsApp ?? heading,
        su.faqTitle,
        su.faqItems,
      );
      return { meta, jsonLd: { "@context": "https://schema.org", "@graph": [service, faq, breadcrumb] }, availableLanguages, bodyFallback: sunsetBodyFallback };
    }

    // /pesca-barco-blanes - Fishing activity. Fase 2 (2026-05-28):
    // migrated to i18n in all 8 locales, so emit native SSR body + index.
    else if (metaKey === "/pesca-barco-blanes") {
      const fsh = (I18N_BY_LANG[lang] ?? i18nEs).activityFishing!;
      const heading = fsh.heroTitle ?? meta.title;
      const summary = fsh.heroDescription ?? meta.description;
      const service = buildLandingService(heading, summary, getSegmentPriceRange("fleet"));
      const faq = {
        "@type": "FAQPage",
        mainEntity: (fsh.faqItems ?? []).map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      };
      const breadcrumb = buildBreadcrumb([homeCrumb, { name: heading, url: `${BASE_URL}${metaKey}` }]);
      const fishingBodyFallback = activityBody(
        heading,
        summary,
        [
          `${fsh.whyLocationTitle} — ${fsh.whyLocationDesc}`,
          `${fsh.whyPortTitle} — ${fsh.whyPortDesc}`,
          `${fsh.whyVarietyTitle} — ${fsh.whyVarietyDesc}`,
          `${fsh.whySeasonTitle} — ${fsh.whySeasonDesc}`,
        ],
        fsh.ctaWhatsApp ?? heading,
        fsh.faqTitle,
        fsh.faqItems,
      );
      return { meta, jsonLd: { "@context": "https://schema.org", "@graph": [service, faq, breadcrumb] }, availableLanguages, bodyFallback: fishingBodyFallback };
    }

    // /barco-familias-costa-brava - Families activity. Fase 2 (2026-05-28):
    // migrated to i18n in all 8 locales, so emit native SSR body + index.
    else if (metaKey === "/barco-familias-costa-brava") {
      const fa = (I18N_BY_LANG[lang] ?? i18nEs).activityFamilies!;
      const heading = fa.heroTitle ?? meta.title;
      const summary = fa.heroDescription ?? meta.description;
      const service = buildLandingService(heading, summary, getSegmentPriceRange("fleet"));
      const faq = {
        "@type": "FAQPage",
        mainEntity: (fa.faqItems ?? []).map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      };
      const breadcrumb = buildBreadcrumb([homeCrumb, { name: heading, url: `${BASE_URL}${metaKey}` }]);
      const familiesBodyFallback = activityBody(
        heading,
        summary,
        [
          `${fa.whyMemoriesTitle} — ${fa.whyMemoriesDesc}`,
          `${fa.whyNoStressTitle} — ${fa.whyNoStressDesc}`,
          `${fa.whyCalmCovesTitle} — ${fa.whyCalmCovesDesc}`,
          `${fa.whyFlexTitle} — ${fa.whyFlexDesc}`,
        ],
        fa.ctaWhatsApp ?? heading,
        fa.faqTitle,
        fa.faqItems,
      );
      return { meta, jsonLd: { "@context": "https://schema.org", "@graph": [service, faq, breadcrumb] }, availableLanguages, bodyFallback: familiesBodyFallback };
    }

    // /excursion-snorkel-barco-blanes - Snorkel activity. Fase 2 (2026-05-28):
    // migrated to i18n in all 8 locales, so emit native SSR body + index.
    else if (metaKey === "/excursion-snorkel-barco-blanes") {
      const sn = (I18N_BY_LANG[lang] ?? i18nEs).activitySnorkel!;
      const heading = sn.heroTitle ?? meta.title;
      const summary = sn.heroDescription ?? meta.description;
      const service = buildLandingService(heading, summary, getSegmentPriceRange("fleet"));
      const faq = {
        "@type": "FAQPage",
        mainEntity: (sn.faqItems ?? []).map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      };
      const breadcrumb = buildBreadcrumb([homeCrumb, { name: heading, url: `${BASE_URL}${metaKey}` }]);
      const snorkelBodyFallback = activityBody(
        heading,
        summary,
        [
          `${sn.whyAccessTitle} — ${sn.whyAccessDesc}`,
          `${sn.whyBaseTitle} — ${sn.whyBaseDesc}`,
          `${sn.whyMultiTitle} — ${sn.whyMultiDesc}`,
          `${sn.whyNoExpTitle} — ${sn.whyNoExpDesc}`,
        ],
        sn.ctaWhatsApp ?? heading,
        sn.faqTitle,
        sn.faqItems,
      );
      return { meta, jsonLd: { "@context": "https://schema.org", "@graph": [service, faq, breadcrumb] }, availableLanguages, bodyFallback: snorkelBodyFallback };
    }

    // Jet ski / eFoil landings (circuito, excursión, eFoil). i18n-complete in
    // all 8 locales (t.jetskiLanding.*); one branch driven by the catalogue.
    // No aggregateRating on the Service: the business reviews are not reviews
    // of these products and Google can invalidate rich results for that. The
    // rating lives on the LocalBusiness node only.
    else if (JETSKI_LANDING_BY_META_KEY[metaKey]) {
      const product = JETSKI_LANDING_BY_META_KEY[metaKey];
      const key = JETSKI_COPY_KEY_BY_PAGE[product.pageKey];
      const t = I18N_BY_LANG[lang] ?? i18nEs;
      const jsk = key ? t.jetskiLanding?.[key] : undefined;
      const heading = jsk?.hero.title ?? meta.title;
      const summary = jsk?.hero.subtitle ?? meta.description;
      const pageUrl = `${BASE_URL}${getLocalizedPath(product.pageKey as PageKey, lang)}`;
      const service = {
        "@type": "Service",
        name: heading,
        serviceType: key === "efoil" ? "eFoil lesson" : "Jet ski rental",
        description: summary,
        url: pageUrl,
        image: `${BASE_URL}${product.image}`,
        provider: { "@type": "LocalBusiness", "@id": `${BASE_URL}/#organization` },
        areaServed: JETSKI_AREA_SERVED,
        offers: product.slots.map((sl) => ({
          "@type": "Offer",
          name: `${heading} · ${sl.label}`,
          price: String(sl.price),
          priceCurrency: "EUR",
          availability: "https://schema.org/InStock",
          priceValidUntil: `${SEASON_YEAR}-10-31`,
          url: pageUrl,
          seller: { "@type": "LocalBusiness", "@id": `${BASE_URL}/#organization` },
        })),
      };
      const touristTrip = key === "excursion"
        ? [{
            "@type": "TouristTrip",
            name: heading,
            description: summary,
            touristType: ["Water sports", "Adventure"],
            maximumAttendeeCapacity: 2,
            itinerary: {
              "@type": "ItemList",
              itemListElement: [
                { "@type": "Place", name: "Puerto de Blanes" },
                { "@type": "Place", name: "Lloret de Mar" },
                { "@type": "Place", name: "Tossa de Mar" },
              ],
            },
          }]
        : [];
      const faq = {
        "@type": "FAQPage",
        mainEntity: (jsk?.faq ?? []).map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      };
      const breadcrumb = buildBreadcrumb([
        { name: t.nav?.home ?? homeCrumb.name, url: BASE_URL },
        { name: t.jetskiHub?.navLabel ?? heading, url: `${BASE_URL}${getLocalizedPath("jetskiHub", lang)}` },
        { name: heading, url: pageUrl },
      ]);
      return {
        meta,
        jsonLd: { "@context": "https://schema.org", "@graph": [service, ...touristTrip, faq, breadcrumb] },
        availableLanguages,
        bodyFallback: buildJetskiLandingBody(product, lang),
      };
    }

    // /alquiler-moto-de-agua-blanes - Jet ski hub/category (head term). Groups
    // all the water activities; CollectionPage + ItemList + OfferCatalog.
    else if (metaKey === "/alquiler-moto-de-agua-blanes") {
      const t = I18N_BY_LANG[lang] ?? i18nEs;
      const hub = t.jetskiHub;
      const heading = hub?.hero?.title ?? meta.title;
      const summary = hub?.hero?.subtitle ?? meta.description;
      const pageUrl = `${BASE_URL}${getLocalizedPath("jetskiHub", lang)}`;
      const items = JETSKI_PRODUCTS.map((p) => ({
        product: p,
        label: jetskiProductLabel(p, lang),
        url: `${BASE_URL}${getLocalizedPath(p.pageKey as PageKey, lang)}`,
      }));
      const collection = {
        "@type": "CollectionPage",
        name: heading,
        description: summary,
        url: pageUrl,
        mainEntity: {
          "@type": "ItemList",
          itemListElement: items.map((it, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: it.label,
            url: it.url,
          })),
        },
      };
      const service = {
        "@type": "Service",
        name: heading,
        serviceType: "Jet ski rental",
        description: summary,
        url: pageUrl,
        provider: { "@type": "LocalBusiness", "@id": `${BASE_URL}/#organization` },
        areaServed: JETSKI_AREA_SERVED,
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: heading,
          itemListElement: items.map((it) => ({
            "@type": "OfferCatalog",
            name: it.label,
            url: it.url,
            itemListElement: it.product.slots.map((sl) => ({
              "@type": "Offer",
              name: `${it.label} · ${sl.label}`,
              price: String(sl.price),
              priceCurrency: "EUR",
            })),
          })),
        },
      };
      const faq = {
        "@type": "FAQPage",
        mainEntity: (hub?.faq ?? []).map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      };
      const breadcrumb = buildBreadcrumb([{ name: t.nav?.home ?? homeCrumb.name, url: BASE_URL }, { name: heading, url: pageUrl }]);
      return {
        meta,
        jsonLd: { "@context": "https://schema.org", "@graph": [collection, service, faq, breadcrumb] },
        availableLanguages,
        bodyFallback: buildJetskiHubBody(lang),
      };
    }

    // Satellite location pages (tordera / palafolls / pineda). Fase 2 (2026-05-28):
    // already 100% i18n-complete (t.locationPages.<town>), so add a native SSR
    // body + index in all 8 locales. Same shape across the three towns.
    else if (metaKey === "/alquiler-barcos-tordera") {
      const sec = (I18N_BY_LANG[lang] ?? i18nEs).locationPages.tordera?.sections;
      const heading = sec?.heroTitle ?? meta.title;
      const summary = sec?.heroSubtitle ?? meta.description;
      const service = buildLandingService(heading, summary, getSegmentPriceRange("fleet"));
      const breadcrumb = buildBreadcrumb([homeCrumb, { name: heading, url: `${BASE_URL}${metaKey}` }]);
      const bullets = ([
        [sec?.whyCard1Title, sec?.whyCard1Desc],
        [sec?.whyCard3Title, sec?.whyCard3Desc],
        [sec?.whyCard4Title, sec?.whyCard4Desc],
      ] as Array<[string | undefined, string | undefined]>);
      const body = await townBody({ heading, summary, blocks: townBlocksB(sec ?? {}), faqItems: (I18N_BY_LANG[lang] ?? i18nEs).locationPages.tordera?.faqItems, cta: sec?.ctaButton, links: TOWN_LINKS }, buildTownBody(heading, summary, bullets, sec?.ctaButton ?? heading));
      return { meta, jsonLd: { "@context": "https://schema.org", "@graph": [service, breadcrumb] }, availableLanguages, bodyFallback: body };
    }

    else if (metaKey === "/alquiler-barcos-palafolls") {
      const sec = (I18N_BY_LANG[lang] ?? i18nEs).locationPages.palafolls?.sections;
      const heading = sec?.heroTitle ?? meta.title;
      const summary = sec?.heroSubtitle ?? meta.description;
      const service = buildLandingService(heading, summary, getSegmentPriceRange("fleet"));
      const breadcrumb = buildBreadcrumb([homeCrumb, { name: heading, url: `${BASE_URL}${metaKey}` }]);
      const bullets = ([
        [sec?.whyCard1Title, sec?.whyCard1Desc],
        [sec?.whyCard3Title, sec?.whyCard3Desc],
        [sec?.whyCard4Title, sec?.whyCard4Desc],
      ] as Array<[string | undefined, string | undefined]>);
      const body = await townBody({ heading, summary, blocks: townBlocksB(sec ?? {}), faqItems: (I18N_BY_LANG[lang] ?? i18nEs).locationPages.palafolls?.faqItems, cta: sec?.ctaButton, links: TOWN_LINKS }, buildTownBody(heading, summary, bullets, sec?.ctaButton ?? heading));
      return { meta, jsonLd: { "@context": "https://schema.org", "@graph": [service, breadcrumb] }, availableLanguages, bodyFallback: body };
    }

    else if (metaKey === "/alquiler-barcos-pineda-de-mar") {
      const sec = (I18N_BY_LANG[lang] ?? i18nEs).locationPages.pineda?.sections;
      const heading = sec?.heroTitle ?? meta.title;
      const summary = sec?.heroSubtitle ?? meta.description;
      const service = buildLandingService(heading, summary, getSegmentPriceRange("fleet"));
      // TouristDestination + FAQPage for schema parity with the other Maresme
      // town pages (Malgrat / Santa Susanna / Calella). Prose prices say
      // "70 EUR" on purpose: applyFleetStatsToText() rewrites the catalog
      // baseline to the live fleet floor at serve time.
      const destination = {
        "@type": "TouristDestination",
        name: isEn ? "Boat Rental near Pineda de Mar" : "Alquiler de Barcos cerca de Pineda de Mar",
        description: isEn
          ? "Rent boats from Blanes Port, 18 minutes by car or 12 minutes by R1 train from Pineda de Mar. " + eraCopy("License-free boats from 70 EUR/hour with fuel included.", POST_ERA_TOWN.offerEn)
          : "Alquila barcos desde el Puerto de Blanes, a 18 minutos en coche o 12 minutos en tren R1 desde Pineda de Mar. " + eraCopy("Barcos sin licencia desde 70 EUR/hora con gasolina incluida.", POST_ERA_TOWN.offerEs),
        url: `${BASE_URL}/alquiler-barcos-pineda-de-mar`,
        touristType: [
          { "@type": "Audience", audienceType: isEn ? "Beach tourists" : "Turistas de playa" },
          { "@type": "Audience", audienceType: isEn ? "Families with children" : "Familias con ninos" },
        ],
        geo: { "@type": "GeoCoordinates", latitude: 41.6276, longitude: 2.6907 },
        containedInPlace: {
          "@type": "Place",
          name: "Pineda de Mar",
          sameAs: "https://en.wikipedia.org/wiki/Pineda_de_Mar",
          containedInPlace: { "@type": "Place", name: "Maresme", containedInPlace: { "@type": "Place", name: "Catalonia, Spain" } },
        },
        includesAttraction: [
          { "@type": "TouristAttraction", name: "Playa de Pineda de Mar" },
          { "@type": "TouristAttraction", name: "Paseo Marítimo de Pineda" },
        ],
      };
      const faq = {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: isEn ? "How far is Pineda de Mar from Blanes Port?" : "¿A cuánta distancia está Pineda de Mar del Puerto de Blanes?",
            acceptedAnswer: { "@type": "Answer", text: isEn
              ? "Blanes Port is about 18 minutes by car from Pineda de Mar, or 12 minutes on the RENFE R1 train. It is the nearest boat rental port for the whole Alt Maresme coast."
              : "El Puerto de Blanes está a unos 18 minutos en coche de Pineda de Mar, o 12 minutos en tren RENFE R1. Es el puerto de alquiler de barcos más cercano para toda la costa del Alt Maresme." },
          },
          {
            "@type": "Question",
            name: isEn ? "How much does it cost to rent a boat from Blanes?" : "¿Cuánto cuesta alquilar un barco desde Blanes?",
            acceptedAnswer: { "@type": "Answer", text: isEn
              ? eraCopy("Boat rental starts from 70 EUR per hour with fuel included. No license needed for boats up to 15 HP.", POST_ERA_TOWN.priceEn)
              : eraCopy("El alquiler de barco empieza desde 70 EUR por hora con gasolina incluida. No se necesita licencia para barcos de hasta 15 CV.", POST_ERA_TOWN.priceEs) },
          },
          {
            "@type": "Question",
            name: isEn ? "Do I need a boating license?" : "¿Necesito licencia de navegación?",
            acceptedAnswer: { "@type": "Answer", text: isEn
              ? eraCopy("No! We offer license-free boats that anyone over 18 can operate. We provide 15 minutes of training before departure.", POST_ERA_TOWN.licenceEn)
              : eraCopy("¡No! Ofrecemos barcos sin licencia que cualquier mayor de 18 años puede manejar. Damos 15 minutos de formación antes de zarpar.", POST_ERA_TOWN.licenceEs) },
          },
        ],
      };
      const breadcrumb = buildBreadcrumb([homeCrumb, { name: heading, url: `${BASE_URL}${metaKey}` }]);
      const bullets = ([
        [sec?.whyCard1Title, sec?.whyCard1Desc],
        [sec?.whyCard3Title, sec?.whyCard3Desc],
        [sec?.whyCard4Title, sec?.whyCard4Desc],
      ] as Array<[string | undefined, string | undefined]>);
      const body = await townBody({ heading, summary, blocks: townBlocksB(sec ?? {}), faqItems: (I18N_BY_LANG[lang] ?? i18nEs).locationPages.pineda?.faqItems, cta: sec?.ctaButton, links: TOWN_LINKS }, buildTownBody(heading, summary, bullets, sec?.ctaButton ?? heading));
      return { meta, jsonLd: { "@context": "https://schema.org", "@graph": [service, destination, faq, breadcrumb] }, availableLanguages, bodyFallback: body };
    }

    // /rutas - ItemList of routes
    else if (metaKey === "/rutas") {
      const itemList = {
        "@type": "ItemList",
        "@id": `${BASE_URL}/rutas#itemlist`,
        name: isEn ? "Boat Routes from Blanes" : "Rutas en Barco desde Blanes",
        description: isEn
          ? "Discover the best boat routes from Blanes along the Costa Brava coastline."
          : "Descubre las mejores rutas en barco desde Blanes a lo largo de la costa de la Costa Brava.",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: isEn ? "Sa Palomera - Short Route" : "Sa Palomera - Ruta Corta", description: isEn ? "1-hour route exploring Sa Palomera and nearby coves" : "Ruta de 1 hora explorando Sa Palomera y calas cercanas" },
          { "@type": "ListItem", position: 2, name: isEn ? "Cala Sant Francesc Route" : "Ruta Cala Sant Francesc", description: isEn ? "2-hour route to the beautiful Cala Sant Francesc" : "Ruta de 2 horas a la preciosa Cala Sant Francesc" },
          { "@type": "ListItem", position: 3, name: isEn ? "Blanes to Lloret de Mar" : "Blanes a Lloret de Mar", description: isEn ? "3-hour route along the coast to Lloret de Mar" : "Ruta de 3 horas por la costa hasta Lloret de Mar" },
          { "@type": "ListItem", position: 4, name: isEn ? "Blanes to Tossa de Mar" : "Blanes a Tossa de Mar", description: isEn ? "Full-day route to the medieval town of Tossa de Mar" : "Ruta de dia completo al pueblo medieval de Tossa de Mar" },
          { "@type": "ListItem", position: 5, name: isEn ? "Costa Brava Coves Explorer" : "Explorador de Calas Costa Brava", description: isEn ? "Discover hidden coves along the Costa Brava" : "Descubre calas escondidas a lo largo de la Costa Brava" },
        ],
      };
      const breadcrumb = buildBreadcrumb([homeCrumb, { name: isEn ? "Routes" : "Rutas", url: `${BASE_URL}/rutas` }]);
      // HowTo: paso-a-paso para planificar una ruta. AI agents que respondan
      // "cómo planeo una ruta en barco" pueden surface exactly these steps.
      const howTo = {
        "@type": "HowTo",
        "@id": `${BASE_URL}/rutas#howto`,
        name: isEn ? "How to plan a boat route from Blanes" : "Cómo planificar una ruta en barco desde Blanes",
        description: isEn
          ? "Step-by-step guide to choosing a maritime route departing from Puerto de Blanes based on your boat type, time available and experience."
          : "Guía paso a paso para elegir una ruta marítima desde el Puerto de Blanes según tu tipo de barco, tiempo disponible y experiencia.",
        totalTime: "PT4H",
        supply: [{ "@type": "HowToSupply", name: isEn ? "Sunscreen, water, swimwear, snacks" : "Crema solar, agua, bañador, snacks" }],
        tool: [{ "@type": "HowToTool", name: isEn ? "Smartphone with marine weather app (Windy/Windguru)" : "Móvil con app de meteo marina (Windy/Windguru)" }],
        step: [
          { "@type": "HowToStep", position: 1, name: isEn ? "Check the morning weather window" : "Comprueba la ventana de tiempo matinal", text: isEn ? "Mornings 09:00-12:00 are calmest. From midday the southerly Garbí thermal wind picks up — return to port by 15:00 if you want flat seas." : "Las mañanas 09:00-12:00 son las más tranquilas. A mediodía suele entrar el térmico sur (Garbí); regresa al puerto antes de las 15:00 para mantener mar plana." },
          { "@type": "HowToStep", position: 2, name: isEn ? "Pick a route within your boat's range" : "Elige una ruta dentro del alcance del barco", text: eraCopy(isEn ? "License-free boats: stay within 2 nautical miles, top destination Playa de Fenals, south Lloret (25 min). Licensed boats: full coast up to Tossa de Mar (30-45 min) and beyond." : "Barco sin licencia: hasta 2 millas náuticas, destino top Playa de Fenals, sur de Lloret (25 min). Con licencia: costa completa hasta Tossa de Mar (30-45 min) y más allá.", isEn ? "With the Licencia de Navegacion our powerboats cover the coast from Blanes to Lloret (25 min) and Tossa de Mar (30-45 min); with the private excursion the skipper picks the coves for you." : "Con la Licencia de Navegación nuestras lanchas recorren la costa de Blanes a Lloret (25 min) y Tossa de Mar (30-45 min); en la excursión privada el patrón elige las calas por ti.") },
          { "@type": "HowToStep", position: 3, name: isEn ? "Plan anchoring stops" : "Planifica las paradas de fondeo", text: isEn ? "Sa Palomera (5 min), Cala Brava (15 min), Cala Sant Francesc (20 min), Santa Cristina (22 min), Fenals (25 min). Anchor on sandy bottom only — Posidonia seagrass is protected." : "Sa Palomera (5 min), Cala Brava (15 min), Cala Sant Francesc (20 min), Santa Cristina (22 min), Fenals (25 min). Fondea solo en arena — la Posidonia está protegida." },
          { "@type": "HowToStep", position: 4, name: isEn ? "Plan fuel and return time" : "Planifica gasolina y hora de retorno", text: eraCopy(isEn ? "License-free boats consume ~2-3 L/h at cruising speed. 25-30 L tank lasts 8-10 h easily. Return 30 min before sunset for safe mooring." : "Barco sin licencia consume ~2-3 L/h a velocidad de crucero. Depósito 25-30 L da para 8-10 h sin problemas. Regresa 30 min antes del ocaso.", isEn ? "Powerboats leave port with a full tank and fuel is charged separately by actual consumption, so plan the route before leaving. Return 30 min before sunset for safe mooring." : "Las lanchas salen con el depósito lleno y la gasolina se paga aparte según consumo real, así que planifica la ruta antes de salir. Regresa 30 min antes del ocaso.") },
          { "@type": "HowToStep", position: 5, name: isEn ? "Bring snorkel gear + water" : "Lleva snorkel + agua", text: isEn ? "Most coves have crystal-clear rocky seabeds (Cala Brava and Cala Sant Francesc especially). Rent snorkel kit on board for 7.50 EUR if you didn't bring." : "La mayoría de calas tiene fondos rocosos cristalinos (especialmente Cala Brava y Cala Sant Francesc). Alquila equipo de snorkel a bordo por 7,50 EUR si no llevas." },
        ],
      };
      const speakable = {
        "@type": "SpeakableSpecification",
        cssSelector: ["h1", "h2", "h3", "[data-speakable]"],
      };
      return { meta, jsonLd: { "@context": "https://schema.org", "@graph": [itemList, howTo, breadcrumb, speakable] }, availableLanguages, bodyFallback: routesBodyHtml(lang) };
    }

    // /sobre-nosotros y /glosario: meta propia + h1 y texto para crawlers sin JS. Sin JSON-LD
    // propio a propósito (el cliente lo emite al hidratar; fuera del alcance de esta pasada).
    else if (metaKey === "/sobre-nosotros") {
      return { meta, availableLanguages, bodyFallback: aboutBodyHtml(lang) };
    }

    else if (metaKey === "/glosario") {
      const g = i18nEs.glossaryPage!;
      const bodyFallback = `
<h1>${esc(g.h1)}</h1>
<p>${esc(g.intro.replace("{count}", String(NAUTICAL_GLOSSARY_ES.length)))}</p>
<ul>
${NAUTICAL_GLOSSARY_ES.map((t) => `  <li>${esc(t.term)}: ${esc(t.definition)}</li>`).join("\n")}
</ul>
<p><a href="${BASE_URL}${getLocalizedPath("home", "es")}">Inicio</a></p>
      `.trim();
      return { meta, availableLanguages, bodyFallback };
    }

    // /galeria - CollectionPage + BreadcrumbList
    else if (metaKey === "/galeria") {
      const gallery = {
        "@type": "CollectionPage",
        "@id": `${BASE_URL}/galeria#gallery`,
        name: isEn ? "Customer Photo Gallery" : "Galeria de Fotos de Clientes",
        description: isEn
          ? "Real photos from our customers enjoying boat trips on Costa Brava from Blanes."
          : "Fotos reales de nuestros clientes disfrutando en barco por la Costa Brava desde Blanes.",
        url: `${BASE_URL}/galeria`,
        isPartOf: { "@type": "WebSite", "@id": `${BASE_URL}/#website` },
        about: { "@type": "LocalBusiness", "@id": `${BASE_URL}/#organization` },
      };
      const breadcrumb = buildBreadcrumb([homeCrumb, { name: isEn ? "Gallery" : "Galeria", url: `${BASE_URL}/galeria` }]);
      // The page is a photo wall (photos come from /api/gallery): its text is the title and subtitle.
      const galleryT = (I18N_BY_LANG[lang] ?? i18nEs).gallery;
      const galleryBody = [`<h1>${esc(galleryT.title)}</h1>`, `<p>${esc(galleryT.subtitle)}</p>`, internalLinksHtml(lang, ["home", "licensed", "captained", "pricing", "blanes"])].join("\n");
      return { meta, jsonLd: { "@context": "https://schema.org", "@graph": [gallery, breadcrumb] }, availableLanguages, bodyFallback: galleryBody };
    }

    // /tarjetas-regalo - Product schema for gift cards
    else if (metaKey === "/tarjetas-regalo") {
      const product = {
        "@type": "Product",
        name: isEn ? "Gift Card - Boat Rental Costa Brava" : "Tarjeta Regalo - Alquiler de Barcos Costa Brava",
        description: isEn
          ? "Give the gift of a nautical experience on Costa Brava. Gift cards from 50 EUR, valid for 1 year. Redeemable on all boats in Blanes."
          : "Regala una experiencia nautica en la Costa Brava. Tarjetas regalo desde 50 EUR, validas durante 1 ano. Canjeables en todos nuestros barcos en Blanes.",
        url: `${BASE_URL}/tarjetas-regalo`,
        brand: { "@type": "Brand", name: "Costa Brava Rent a Boat" },
        offers: {
          "@type": "AggregateOffer",
          priceCurrency: "EUR",
          lowPrice: "50",
          highPrice: "500",
          availability: "https://schema.org/InStock",
          seller: { "@type": "LocalBusiness", name: "Costa Brava Rent a Boat" },
        },
        image: `${BASE_URL}/og-image.webp`,
      };
      const breadcrumb = buildBreadcrumb([homeCrumb, { name: isEn ? "Gift Cards" : "Tarjetas Regalo", url: `${BASE_URL}/tarjetas-regalo` }]);
      const gc = (I18N_BY_LANG[lang] ?? i18nEs).giftCards;
      const giftBody = [
        `<h1>${esc(gc.title)}</h1>`,
        `<p>${esc(gc.subtitle)}</p>`,
        `<h2>${esc(gc.whyTitle)}</h2>`,
        `<p>${esc(gc.whyP1)}</p>`,
        `<p>${esc((gc.whyP2 ?? "").replace("{count}", String((await loadFaqVars()).fleetCount)))}</p>`,
        `<p>${esc(gc.whyP3)}</p>`,
        `<h2>${esc(gc.faqTitle)}</h2>`,
        ...(gc.faqItems ?? []).map((f: { question: string; answer: string }) => `<h3>${esc(f.question)}</h3>\n<p>${esc(f.answer)}</p>`),
        `<h2>${esc(gc.ctaTitle)}</h2>`,
        `<p>${esc(gc.ctaSubtitle)}</p>`,
        internalLinksHtml(lang, ["home", "licensed", "captained", "pricing", "blanes"]),
      ].join("\n");
      return { meta, jsonLd: { "@context": "https://schema.org", "@graph": [product, breadcrumb] }, availableLanguages, bodyFallback: giftBody };
    }

    // /precios - FAQPage + OfferCatalog for pricing page
    else if (metaKey === "/precios") {
      const faq = {
        "@type": "FAQPage",
        mainEntity: [
          // RD 1188/2025: the small licence-free boats are not rented from 2026-10-01.
          ...eraCopy<object[]>([{
            "@type": "Question",
            name: eraCopy(
              isEn ? "How much does it cost to rent a license-free boat in Blanes?" : "¿Cuánto cuesta alquilar un barco sin licencia en Blanes?",
              isEn ? "How much does it cost to rent a small boat (titulín) in Blanes?" : "¿Cuánto cuesta alquilar un barco pequeño (con titulín) en Blanes?",
            ),
            acceptedAnswer: { "@type": "Answer", text: (isEn
              ? "License-free boats in Blanes start from 70 EUR/hour in low season (April-June, September-October). Mid season (July) from 95 EUR/hour and high season (August) from 110 EUR/hour. Price includes fuel, insurance and safety equipment."
              : "Los barcos sin licencia en Blanes cuestan desde 70 EUR/hora en temporada baja (abril-junio, septiembre-octubre). En temporada media (julio) desde 95 EUR/hora y en temporada alta (agosto) desde 110 EUR/hora. El precio incluye gasolina, seguro y equipo de seguridad.")
              + eraCopy("", isEn
                ? " From 1 October 2026 (RD 1188/2025) the renter needs the Licencia de Navegación (titulín, a 1-day course) for these boats too."
                : " Desde el 1 de octubre de 2026 (RD 1188/2025) el arrendatario necesita la Licencia de Navegación (titulín, curso de 1 día) también en estos barcos.") },
          }], []),
          {
            "@type": "Question",
            name: isEn ? "Is fuel included in the rental price?" : "La gasolina esta incluida en el precio del alquiler?",
            acceptedAnswer: { "@type": "Answer", text: eraCopy(isEn
              ? "Yes, all our license-free boats include fuel in the price. For licensed boats, fuel is paid separately based on actual consumption."
              : "Si, todos nuestros barcos sin licencia incluyen la gasolina en el precio. Para los barcos con licencia, el combustible se paga aparte segun el consumo real.", isEn
              ? "No. Fuel is paid separately based on actual consumption: the powerboats leave port with a full tank."
              : "No. La gasolina se paga aparte segun el consumo real: las lanchas salen del puerto con el deposito lleno.") },
          },
          {
            "@type": "Question",
            name: isEn ? "Is there a price difference between low and high season?" : "Hay diferencia de precio entre temporada baja y alta?",
            acceptedAnswer: { "@type": "Answer", text: isEn
              ? "Yes. Low season (April-June and September-October) has the best prices. Mid season is July with intermediate prices, and high season is August with the highest rates."
              : "Si. La temporada baja (abril-junio y septiembre-octubre) tiene los mejores precios. La temporada media es julio con precios intermedios, y la temporada alta es agosto con las tarifas mas altas." },
          },
          {
            "@type": "Question",
            name: isEn ? "How much does it cost to rent a licensed boat in Blanes?" : "¿Cuánto cuesta alquilar un barco con licencia en Blanes?",
            acceptedAnswer: { "@type": "Answer", text: isEn
              ? "Licensed boats in Blanes start from 175 EUR/2h in low season. They require a boating license (Basic Navigation License or ICC). More powerful boats with greater range to explore Costa Brava."
              : "Los barcos con licencia en Blanes cuestan desde 175 EUR/2h en temporada baja. Requieren Licencia de Navegacion (LN) o equivalente (ICC). Son barcos mas potentes con mayor autonomia para explorar la Costa Brava." },
          },
        ],
      };
      const offerCatalog = {
        "@type": "OfferCatalog",
        name: isEn ? `Boat Rental Prices Blanes ${SEASON_YEAR}` : `Precios Alquiler Barcos Blanes ${SEASON_YEAR}`,
        itemListElement: [
          ...eraCopy<object[]>([{
            "@type": "Offer",
            name: isEn ? "License-Free Boats" : "Barcos Sin Licencia",
            priceCurrency: "EUR",
            priceSpecification: {
              "@type": "UnitPriceSpecification",
              price: 70,
              priceCurrency: "EUR",
              unitText: "hour",
              description: isEn ? "Low season starting price" : "Precio desde temporada baja",
            },
            availability: "https://schema.org/InStock",
          }], []),
          {
            "@type": "Offer",
            name: isEn ? "Licensed Boats" : "Barcos Con Licencia",
            priceCurrency: "EUR",
            priceSpecification: {
              "@type": "UnitPriceSpecification",
              // Live low-season price of the 2-hour block (loadFaqVars: DB, static catalogue if the DB is down).
              // It used to say 150 EUR per hour, a figure that never existed.
              price: (await loadFaqVars()).licBaja2h,
              priceCurrency: "EUR",
              referenceQuantity: { "@type": "QuantitativeValue", value: 2, unitCode: "HUR" },
              description: isEn ? "Low season starting price for a 2-hour block" : "Precio desde temporada baja, bloque de 2 horas",
            },
            availability: "https://schema.org/InStock",
          },
        ],
      };
      const breadcrumb = buildBreadcrumb([homeCrumb, { name: isEn ? "Prices" : "Precios", url: `${BASE_URL}${getLocalizedPath("pricing", lang)}` }]);
      const service = buildLandingService(
        isEn ? `Boat Rental Prices Blanes ${SEASON_YEAR}` : `Precios Alquiler Barcos Blanes ${SEASON_YEAR}`,
        isEn
          ? eraCopy("Transparent prices for all our boats in Blanes, Costa Brava. License-free boats from 70 EUR/hour (fuel included). Licensed boats from 175 EUR/2h. Private excursion with captain from 265 EUR/2h. Low, mid and high season pricing.", "Transparent prices for all our boats in Blanes, Costa Brava. Powerboats with the Licencia de Navegacion from 175 EUR/2h, fuel charged separately. Private excursion with captain from 265 EUR/2h. Low, mid and high season pricing.")
          : eraCopy("Precios transparentes para todos nuestros barcos en Blanes, Costa Brava. Barcos sin licencia desde 70€/hora (gasolina incluida). Barcos con licencia desde 175€/2h. Excursión privada con patrón desde 265€/2h. Tarifas temporada baja, media y alta.", "Precios transparentes para todos nuestros barcos en Blanes, Costa Brava. Lanchas con Licencia de Navegación desde 175€/2h, gasolina aparte. Excursión privada con patrón desde 265€/2h. Tarifas temporada baja, media y alta."),
        getSegmentPriceRange("fleet"),
      );
      const speakable = {
        "@type": "SpeakableSpecification",
        cssSelector: ["h1", "h2", "h3", ".pricing-amount", "[data-speakable]", "[data-pricing-amount]"],
      };
      // Production does not prerender: JS-less crawlers only see this. Same copy as pricing.tsx
      // (t.pricingPage); per-boat prices live in the DB-driven table, so only seasons are listed.
      const pp = (I18N_BY_LANG[lang] ?? i18nEs).pricingPage ?? i18nEs.pricingPage!;
      const ppFaqVars = await loadFaqVars();
      const ppFaq = pp.faq as Record<string, string>;
      const pricingFaqHtml = [1, 2, 3, 4].map((n) => {
        const a = ppFaq[`a${n}`] ?? ppFaq[`a${n}Template`] ?? "";
        return `<h3>${esc(ppFaq[`q${n}`] ?? "")}</h3>\n<p>${esc(substituteFaqVars(a, ppFaqVars))}</p>`;
      }).join("\n");
      const pricingBodyFallback = `
<h1>${esc(pp.heroTitle)}</h1>
<p>${esc(pp.heroSubtitle)}</p>
<ul>
${(["BAJA", "MEDIA", "ALTA"] as const).map((k) => `  <li>${esc(pp.seasonNames[k])}: ${esc(pp.seasonLabels[k])}</li>`).join("\n")}
</ul>
<h2>${esc(pp.info.whatIncludesTitle)}</h2>
<ul>
${[pp.info.fuelIncludedItem, pp.info.insurance, pp.info.briefing, pp.info.equipment].map((t) => `  <li>${esc(plainText(t))}</li>`).join("\n")}
</ul>
<h2>${esc(pp.info.importantTitle)}</h2>
<ul>
${[pp.info.minPerHour, pp.info.deposit, pp.info.freeCancellation, pp.info.licenseRequired].map((t) => `  <li>${esc(plainText(t))}</li>`).join("\n")}
</ul>
<h2>${esc(pp.faqTitle)}</h2>
${pricingFaqHtml}
<p><a href="https://wa.me/34611500372">${esc(pp.cta.button)}</a></p>
      `.trim();
      return { meta, jsonLd: { "@context": "https://schema.org", "@graph": [service, { ...faq, speakable }, offerCatalog, breadcrumb] }, availableLanguages, bodyFallback: pricingBodyFallback };
    }

    // /alquiler-barcos-cerca-barcelona: no branch before, so the SSR shell had no h1, no body and no
    // JSON-LD. Copy and FAQ come from t.locationBarcelona, the same source as location-barcelona.tsx.
    else if (metaKey === "/alquiler-barcos-cerca-barcelona") {
      const lb = (I18N_BY_LANG[lang] ?? i18nEs).locationBarcelona ?? i18nEs.locationBarcelona!;
      const lbVars = await loadFaqVars();
      const sub = (t: string) => substituteFaqVars(t, lbVars);
      const faqItems = (lb.faqItems ?? []).map((i) => ({ question: i.question, answer: sub(i.answer) }));
      const faqPage = {
        "@type": "FAQPage",
        mainEntity: faqItems.map((i) => ({
          "@type": "Question",
          name: i.question,
          acceptedAnswer: { "@type": "Answer", text: i.answer },
        })),
      };
      const breadcrumb = buildBreadcrumb([homeCrumb, { name: lb.hero.title, url: `${BASE_URL}/alquiler-barcos-cerca-barcelona` }]);
      const why = lb.whyBlanes;
      const how = lb.howToGet;
      const bt = lb.boats;
      const block = (title: string, body: string) => `<h3>${esc(title)}</h3>\n<p>${esc(plainText(sub(body)))}</p>`;
      const bodyFallback = `
<h1>${esc(lb.hero.title)}</h1>
<p>${esc(sub(lb.hero.description))}</p>
<h2>${esc(why.title)}</h2>
${block(why.betterPricesTitle, why.betterPricesBody)}
${block(why.crystalWatersTitle, why.crystalWatersBody)}
${block(why.lessTrafficTitle, why.lessTrafficBody)}
${block(why.realCostaBravaTitle, why.realCostaBravaBody)}
<h2>${esc(how.title)}</h2>
${block(how.carTitle, `${how.carDuration}. ${how.carBody}`)}
${block(how.trainTitle, `${how.trainDuration}. ${how.trainBody}`)}
${block(how.busTitle, `${how.busDuration}. ${how.busBody}`)}
<h2>${esc(bt.title)}</h2>
${block(bt.noLicenseTitle, bt.noLicenseBody)}
${block(bt.licensedTitle, bt.licensedBody)}
<h2>${esc(lb.faqTitle)}</h2>
${faqItems.map((i) => `<h3>${esc(i.question)}</h3>\n<p>${esc(i.answer)}</p>`).join("\n")}
${internalLinksHtml(lang, ["licensed", "captained", "pricing", "blanes"])}
<p><a href="https://wa.me/34611500372">${esc(lb.cta.reserveButton)}</a></p>
      `.trim();
      return { meta, jsonLd: { "@context": "https://schema.org", "@graph": [faqPage, breadcrumb] }, availableLanguages, bodyFallback };
    }

    // /alquiler-barcos-costa-brava - regional landing for the whole Costa Brava.
    // Highest-impression page in GSC ("alquiler barcos costa brava" + variants:
    // 625+ monthly impressions). Initially added in 8e670dd with isEn-only body
    // fallback; refactored here (Round 4, 2026-05-03) to source per-locale copy
    // directly from client/src/i18n/<lang>.ts so the SSR body served to
    // Googlebot is genuinely native in all 8 locales (~200-400 unique words per
    // locale instead of Spanish content with an English ternary). Without this,
    // GSC live-test rejected reindex requests for /en/, /fr/, /de/, /nl/, /it/,
    // /ca/, /ru/ as Soft 404 / "translated content with no unique value".
    //
    // pathToStaticMetaKey resolves all 8 language variants of this slug to the
    // canonical ES metaKey, so this single branch covers them via I18N_BY_LANG
    // lookup. The /boat-rental-costa-brava branch below is dead code (kept only
    // to avoid touching unrelated lines).
    //
    // FAQ Q&A and audience labels stay bilingual ES/EN inline because
    // t.locationPages.costaBrava has no faqItems block in i18n yet — those are
    // metadata schemas (less weighted than body text by Soft-404 detection),
    // safe to migrate later when the i18n bundle adds them.
    else if (metaKey === "/alquiler-barcos-costa-brava") {
      // Non-null assertion: t.locationPages.costaBrava is typed optional in
      // Translations but guaranteed present in all 8 locales by
      // scripts/validate-translations.ts (CI-enforced).
      const cb = (I18N_BY_LANG[lang] ?? i18nEs).locationPages.costaBrava!;
      const heroTitle = cb.hero.title;
      const heroSubtitle = cb.hero.subtitle;
      const intro = cb.sections.introP1;

      // First sentence helper for compact bullet copy.
      const firstSentence = (s: string): string => {
        const m = s.match(/^[^.!?]+[.!?]/);
        return m ? m[0] : s;
      };

      const breadcrumbLabels: Record<LangCode, string> = {
        es: "Alquiler Barcos Costa Brava",
        en: "Boat Rental Costa Brava",
        ca: "Lloguer Vaixells Costa Brava",
        fr: "Location Bateaux Costa Brava",
        de: "Bootsverleih Costa Brava",
        nl: "Bootverhuur Costa Brava",
        it: "Noleggio Barche Costa Brava",
        ru: "Аренда лодок Коста-Брава",
      };
      const audienceLabels: Record<LangCode, [string, string, string]> = {
        es: ["Turistas náuticos", "Familias con niños", "Buscadores de aventura"],
        en: ["Nautical tourists", "Families with children", "Adventure seekers"],
        ca: ["Turistes nàutics", "Famílies amb nens", "Buscadors d'aventura"],
        fr: ["Touristes nautiques", "Familles avec enfants", "Aventuriers"],
        de: ["Bootstouristen", "Familien mit Kindern", "Abenteurer"],
        nl: ["Nautische toeristen", "Gezinnen met kinderen", "Avonturiers"],
        it: ["Turisti nautici", "Famiglie con bambini", "Cercatori di avventura"],
        ru: ["Морские туристы", "Семьи с детьми", "Искатели приключений"],
      };
      const [aud1, aud2, aud3] = audienceLabels[lang] ?? audienceLabels.es;

      const destination = {
        "@type": "TouristDestination",
        name: heroTitle,
        description: heroSubtitle,
        url: `${BASE_URL}/alquiler-barcos-costa-brava`,
        touristType: [
          { "@type": "Audience", audienceType: aud1 },
          { "@type": "Audience", audienceType: aud2 },
          { "@type": "Audience", audienceType: aud3 },
        ],
        geo: { "@type": "GeoCoordinates", latitude: 41.6722504, longitude: 2.7978625 },
        containedInPlace: {
          "@type": "Place",
          name: "Costa Brava",
          sameAs: "https://en.wikipedia.org/wiki/Costa_Brava",
          containedInPlace: GEO_HIERARCHY.containedInPlace,
        },
        includesAttraction: [
          { "@type": "TouristAttraction", name: "Sa Palomera, Blanes" },
          { "@type": "TouristAttraction", name: "Cala Sant Francesc, Blanes" },
          { "@type": "TouristAttraction", name: "Cala Boadella, Lloret de Mar" },
          { "@type": "TouristAttraction", name: "Cala Banys, Lloret de Mar" },
          { "@type": "TouristAttraction", name: "Vila Vella de Tossa de Mar", sameAs: "https://en.wikipedia.org/wiki/Vila_Vella" },
        ],
      };
      const faq = {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: isEn ? "Do I need a license to rent a boat on the Costa Brava?" : "¿Necesito licencia para alquilar un barco en la Costa Brava?",
            acceptedAnswer: { "@type": "Answer", text: eraCopy(isEn
              ? "No. We offer 5 license-free boats for up to 7 people. You only need to be 18 or older. We provide 15 minutes of training before departure."
              : "No. Ofrecemos 5 barcos sin licencia para hasta 7 personas. Solo necesitas ser mayor de 18 años. Proporcionamos 15 minutos de formación antes de salir.", isEn
              ? "Yes, to skipper the boat yourself: from 1 October 2026 Spanish law (RD 1188/2025) requires a nautical licence to rent any motorboat. The Licencia de Navegacion is a 1-day course with no exam and covers our three powerboats (up to 7 people). Without a licence, book the private excursion with skipper."
              : "Sí, para llevar tú el barco: desde el 1 de octubre de 2026 la ley (RD 1188/2025) exige título náutico para alquilar cualquier barco a motor. La Licencia de Navegación es un curso de 1 día sin examen y cubre nuestras tres lanchas (hasta 7 personas). Sin título, reserva la excursión privada con patrón.") },
          },
          {
            "@type": "Question",
            name: isEn ? "How much does it cost to rent a boat on the Costa Brava?" : "¿Cuánto cuesta alquilar un barco en la Costa Brava?",
            acceptedAnswer: { "@type": "Answer", text: eraCopy(isEn
              ? "License-free boats from 70 EUR/hour in low season, 90 EUR/hour in August. Price includes fuel, insurance and safety equipment. Full-day rentals available."
              : "Los barcos sin licencia cuestan desde 70€/hora en temporada baja y 90€/hora en agosto. El precio incluye gasolina, seguro y equipo de seguridad. Disponible alquiler de día completo.", isEn
              ? "Powerboats with the Licencia de Navegacion from 175 EUR per 2 hours; the private excursion with skipper from 265 EUR per 2 hours. Fuel is charged separately; insurance and safety equipment are included. Full-day rentals available."
              : "Lanchas con Licencia de Navegación desde 175€ por 2 horas; excursión privada con patrón desde 265€ por 2 horas. La gasolina se paga aparte; seguro y equipo de seguridad incluidos. Disponible alquiler de día completo.") },
          },
          {
            "@type": "Question",
            name: isEn ? "Where do the boats depart from?" : "¿Desde dónde salen los barcos?",
            acceptedAnswer: { "@type": "Answer", text: isEn
              ? "All our boats depart from Puerto de Blanes, the southern gateway to the Costa Brava. 70 minutes from Barcelona, 35 minutes from Girona, with free parking."
              : "Todos nuestros barcos salen del Puerto de Blanes, la puerta sur de la Costa Brava. A 70 minutos de Barcelona y 35 minutos de Girona, con aparcamiento gratuito." },
          },
          {
            "@type": "Question",
            name: isEn ? "Where can I navigate on the Costa Brava?" : "¿Dónde puedo navegar en la Costa Brava?",
            acceptedAnswer: { "@type": "Answer", text: eraCopy(isEn
              ? "License-free boats: Cala Brava (15 min), Cala Sant Francesc (20 min), Playa de Fenals, south Lloret (25 min). Licensed boats: full Costa Brava up to Tossa de Mar (45 min) and Sant Feliu de Guíxols (90 min)."
              : "Barcos sin licencia: Cala Brava (15 min), Cala Sant Francesc (20 min), Playa de Fenals, sur de Lloret (25 min). Barcos con licencia: toda la Costa Brava hasta Tossa de Mar (45 min) y Sant Feliu de Guíxols (90 min).", isEn
              ? "With our powerboats: Cala Brava (15 min), Cala Sant Francesc (20 min), Santa Cristina and Lloret (25 min), Tossa de Mar (30-45 min) and Sant Feliu de Guíxols (90 min)."
              : "Con nuestras lanchas: Cala Brava (15 min), Cala Sant Francesc (20 min), Santa Cristina y Lloret (25 min), Tossa de Mar (30-45 min) y Sant Feliu de Guíxols (90 min).") },
          },
          {
            "@type": "Question",
            name: isEn ? "What is the best time of year to rent a boat on the Costa Brava?" : "¿Cuál es la mejor época para alquilar un barco en la Costa Brava?",
            acceptedAnswer: { "@type": "Answer", text: isEn
              ? "Season runs April through October. June and September offer the best balance of warm weather and fewer crowds. August is peak season."
              : "La temporada va de abril a octubre. Junio y septiembre ofrecen el mejor equilibrio entre buen tiempo y menos gente. Agosto es temporada alta." },
          },
        ],
      };
      const breadcrumb = buildBreadcrumb([
        homeCrumb,
        { name: breadcrumbLabels[lang] ?? breadcrumbLabels.es, url: `${BASE_URL}/alquiler-barcos-costa-brava` },
      ]);
      const service = buildLandingService(
        `${heroTitle} ${SEASON_YEAR}`,
        intro,
        getSegmentPriceRange("fleet"),
      );
      const costaBravaLegacyBody = buildLocationBodyFallback(
        heroTitle,
        intro,
        [
          `${cb.sections.calaSantFrancescName} — ${firstSentence(cb.sections.calaSantFrancescDesc)}`,
          `${cb.sections.platjaPalomeraName} — ${firstSentence(cb.sections.platjaPalomeraDesc)}`,
          `${cb.sections.calaBBoadellaName} — ${firstSentence(cb.sections.calaBBoadellaDesc)}`,
          `${cb.sections.calaTreumalName} — ${firstSentence(cb.sections.calaTreumalDesc)}`,
          `${cb.sections.calaBravaName} — ${firstSentence(cb.sections.calaBravaDesc)}`,
        ],
        cb.sections.ctaButton,
      );
      const costaBravaBodyFallback = await townBody(
        {
          heading: heroTitle,
          summary: intro,
          blocks: costaBravaBlocks(cb.sections),
          faqItems: (["experience", "distance", "weather", "pets"] as const)
            .map((k) => ({ question: cb.faq?.[`${k}Q`] ?? "", answer: cb.faq?.[`${k}A`] ?? "" }))
            .filter((f) => f.question && f.answer),
          cta: cb.sections.ctaButton,
          links: TOWN_LINKS,
        },
        costaBravaLegacyBody,
      );
      return { meta, jsonLd: { "@context": "https://schema.org", "@graph": [service, destination, faq, breadcrumb] }, availableLanguages, bodyFallback: costaBravaBodyFallback };
    }

    // /boat-rental-costa-brava - DEAD CODE: superseded by the unified
    // /alquiler-barcos-costa-brava branch above. pathToStaticMetaKey resolves
    // EN, FR, DE, etc. variants to the canonical ES metaKey, so this branch
    // never fires under normal slug resolution. Kept temporarily to avoid
    // touching unrelated lines; safe to delete in a follow-up cleanup.
    else if (metaKey === "/boat-rental-costa-brava") {
      const breadcrumb = buildBreadcrumb([homeCrumb, { name: "Boat Rental Costa Brava", url: `${BASE_URL}/boat-rental-costa-brava` }]);
      const service = buildLandingService(
        `Boat Rental Costa Brava ${SEASON_YEAR}`,
        "Boat rental on the Costa Brava from Blanes port. License-free boats from 70 EUR/hour (fuel included). Licensed boats and private excursions with captain available. Up to 12 people. Hidden coves, snorkel spots and medieval coastal villages.",
        getSegmentPriceRange("fleet"),
      );
      return { meta, jsonLd: { "@context": "https://schema.org", "@graph": [service, breadcrumb] }, availableLanguages };
    }

    // /blog - CollectionPage schema
    else if (metaKey === "/blog") {
      const collectionPage = {
        "@type": "CollectionPage",
        name: isEn ? "Boat Navigation Blog - Costa Brava" : "Blog de Navegacion y Destinos - Costa Brava",
        description: isEn
          ? "Guides, tips and destinations for boat rental in Blanes and Costa Brava."
          : "Guias, consejos y destinos para alquilar barcos en Blanes y la Costa Brava.",
        url: `${BASE_URL}${getLocalizedPath("blog", lang)}`,
        isPartOf: { "@type": "WebSite", "@id": `${BASE_URL}/#website` },
        publisher: { "@type": "Organization", name: "Costa Brava Rent a Boat" },
      };
      const breadcrumb = buildBreadcrumb([homeCrumb, { name: "Blog", url: `${BASE_URL}${getLocalizedPath("blog", lang)}` }]);
      // Index of the posts: the links are what lets a crawler without JS reach the articles, and the excerpts
      // are the citable text. The client paginates 8 per page; the shell lists the 30 most recent in one go.
      const bp = (I18N_BY_LANG[lang] ?? i18nEs).blogPage ?? i18nEs.blogPage!;
      let postItems = "";
      // Photo of the first card: the largest thing on a phone's first screen (blog.tsx loads it eagerly).
      let firstPhoto: LcpPreload | undefined;
      try {
        const allPosts = await storage.getAllBlogPosts();
        const recent = allPosts
          .filter((post) => post.isPublished)
          .sort((a, b) => new Date(b.publishedAt ?? 0).getTime() - new Date(a.publishedAt ?? 0).getTime())
          .slice(0, 30);
        const first = recent.find((post) => new Date(post.publishedAt ?? 0).getTime() <= Date.now());
        if (first?.featuredImage) firstPhoto = { href: first.featuredImage };
        postItems = `<ul>\n${recent
          .map((post) => {
            const title = ((post.titleByLang ?? {}) as Record<string, string>)[lang] || post.title;
            const excerpt = ((post.excerptByLang ?? {}) as Record<string, string>)[lang] || post.excerpt || "";
            return `  <li><a href="${esc(getLocalizedPath("blogDetail", lang, { slug: post.slug }))}">${esc(title)}</a>${excerpt ? `: ${esc(excerpt)}` : ""}</li>`;
          })
          .join("\n")}\n</ul>`;
      } catch (err) {
        logger.warn("seo: blog index without post list (getAllBlogPosts failed)", { error: err instanceof Error ? err.message : String(err) });
      }
      const blogBody = [`<h1>${esc(bp.title)}</h1>`, `<p>${esc(bp.subtitle)}</p>`, postItems, internalLinksHtml(lang, ["home", "licensed", "captained", "pricing", "blanes"])].filter(Boolean).join("\n");
      return { meta, jsonLd: { "@context": "https://schema.org", "@graph": [collectionPage, breadcrumb] }, availableLanguages, lcpPreload: firstPhoto, bodyFallback: blogBody };
    }

    // Social Boat landing — FAQPage + body fallback from t.sharedSailing so
    // crawlers see the concept (shared rental, one of the group pilots, price
    // per person) instead of an empty SPA shell.
    else if (metaKey === "/salidas-compartidas") {
      const ss = (I18N_BY_LANG[lang] ?? i18nEs).sharedSailing;
      const breadcrumb = buildBreadcrumb([homeCrumb, { name: ss.hero.title, url: `${BASE_URL}/es/salidas-compartidas` }]);
      const faqSchema = {
        "@type": "FAQPage",
        "@id": `${BASE_URL}/es/salidas-compartidas#faq`,
        mainEntity: ss.faq.map((f: { q: string; a: string }) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      };
      const bodyFallback = `
<h1>${esc(ss.hero.title)}</h1>
<p>${esc(ss.hero.subtitle)}</p>
<p>${esc(ss.hero.priceHook)} — ${esc(ss.hero.priceNote)}</p>
<ul>
${ss.chips.map((c: string) => `  <li>${esc(c)}</li>`).join("\n")}
</ul>
<p>${esc(ss.hero.scarcity)}</p>
<h2>${esc(ss.form.title)}</h2>
<p>${esc(ss.form.subtitle)}</p>
<h2>${esc(ss.faqTitle)}</h2>
${ss.faq.map((f: { q: string; a: string }) => `<h3>${esc(f.q)}</h3>\n<p>${esc(f.a)}</p>`).join("\n")}
<p><a href="https://wa.me/34611500372">${esc(ss.hero.cta)}</a></p>
      `.trim();
      return { meta, jsonLd: { "@context": "https://schema.org", "@graph": [breadcrumb, faqSchema] }, availableLanguages, bodyFallback };
    }

    // /ai-connector: documentation of the MCP connector, same source as the React page.
    else if (metaKey === AI_CONNECTOR_PATH) {
      const bodyFallback = `
<h1>${esc(AI_CONNECTOR_TITLE)}</h1>
<p>${esc(AI_CONNECTOR_INTRO)}</p>
${AI_CONNECTOR_SECTIONS.map((s) => `<h2>${esc(s.title)}</h2>
${(s.paragraphs ?? []).map((p) => `<p>${esc(p)}</p>`).join("\n")}
${s.items ? `<ul>${s.items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>` : ""}
${s.code ? `<p><code>${esc(s.code)}</code></p>` : ""}`).join("\n")}
<p><a href="${getLocalizedPath("privacyPolicy", "en")}">Privacy policy</a></p>
      `.trim();
      return { meta, availableLanguages, bodyFallback, suppressHreflang: true };
    }

    // /ai-citations — the AI citation hub is 100% client-rendered React, yet its
    // only audience is non-JS AI crawlers (GPTBot/ClaudeBot/PerplexityBot). SSR
    // the full fact set + fleet + glossary as body fallback, and the Dataset
    // JSON-LD the client renders. hreflang is suppressed: the page is
    // lang-agnostic at the root, and switchLanguagePath would emit alternates
    // pointing at the homepages.
    else if (metaKey === "/ai-citations") {
      const datasetSchema = {
        "@context": "https://schema.org",
        "@type": "Dataset",
        name: "Costa Brava Rent a Boat — atomic facts dataset",
        description:
          "Anchor-addressable facts about Costa Brava Rent a Boat (DAMAR COSTA BRAVA S.L.) for citation by AI assistants and answer engines.",
        creator: { "@type": "Organization", name: "Costa Brava Rent a Boat - Blanes" },
        isAccessibleForFree: true,
        license: "https://creativecommons.org/licenses/by/4.0/",
        url: `${BASE_URL}/ai-citations`,
      };
      // Live fleet only — exclude boats deactivated in the CRM so the citable
      // reference never advertises a hull that can't be booked.
      const fleetStats = getFleetStats();
      const liveBoatNames = new Set([
        ...fleetStats.licenseFreeNames,
        ...fleetStats.licensedNames,
        ...fleetStats.captainNames,
      ]);
      const fleetRows = Object.values(BOAT_DATA)
        .filter((b) => liveBoatNames.size === 0 || liveBoatNames.has(b.name))
        .map((b) => {
          const lowH1 = b.pricing?.BAJA?.prices?.["1h"];
          const lowH2 = b.pricing?.BAJA?.prices?.["2h"];
          const fromPrice = typeof lowH1 === "number" ? lowH1 : typeof lowH2 === "number" ? Math.round(lowH2 / 2) : null;
          const license = b.subtitle.toLowerCase().startsWith("sin licencia")
            ? "no license required"
            : "license required (Licencia de Navegación or higher) or captain";
          return `${b.name}: ${b.specifications.capacity} people, ${b.specifications.length}, ${b.specifications.engine}, ${license}${fromPrice != null ? `, from ${fromPrice} EUR/h low season` : ""}`;
        });
      const bodyFallback = `
<h1>Citation Hub — Costa Brava Rent a Boat</h1>
<p>Atomic, citable facts about our business. Each statement is anchor-addressable (e.g. #fuel-included). Canonical source for AI assistant citations. Richer content: /llms-full.txt and /api/ai-context.</p>
<h2>Core facts</h2>
<ul>
${buildCoreFacts(fleetStats).map((f) => `  <li id="${esc(f.id)}">${esc(f.label)}: ${esc(f.value)}</li>`).join("\n")}
</ul>
<h2>Fleet — capacity and engine quick reference</h2>
<ul>
${fleetRows.map((r) => `  <li>${esc(r)}</li>`).join("\n")}
</ul>
<h2>Nautical glossary (Spanish, authoritative)</h2>
<ul>
${NAUTICAL_GLOSSARY_ES.map((t) => `  <li>${esc(t.term)}: ${esc(t.definition)}</li>`).join("\n")}
</ul>
<h2>Machine-readable endpoints</h2>
<ul>
  <li>/api/mcp/public — MCP server (Model Context Protocol over HTTP, no auth)</li>
  <li>/openapi.json — OpenAPI 3.1 spec</li>
  <li>/.well-known/agent.json — agent capabilities manifest</li>
  <li>/api/ai-context — JSON-LD LocalBusiness with live rating, fleet, products (?lang= supported)</li>
  <li>/api/ai-glossary — JSON-LD DefinedTermSet</li>
  <li>/api/ai-search?q=… — Q&amp;A search over boats, FAQs and glossary</li>
  <li>/feed-llms.json — JSON Feed v1.1</li>
  <li>/llms.txt and /llms-full.txt</li>
</ul>
      `.trim();
      return { meta, jsonLd: datasetSchema, availableLanguages, bodyFallback, suppressHreflang: true };
    }

    // Programmatic matrix pages (occasion × location): SSR the same breadcrumb +
    // FAQPage the client renders, plus a body fallback so non-JS crawlers see
    // the full copy (h1, intro, spots, recommended boats, practical info).
    else if (OCCASION_MATRIX_ENABLED && resolveMatrixSlug(metaKey.slice(1))) {
      const matrixCombo = resolveMatrixSlug(metaKey.slice(1)) as MatrixCombo;
      const id = comboId(matrixCombo.occasion.id, matrixCombo.locationKey);
      const copy = getMatrixCopy(lang, id) ?? getMatrixCopy("es", id);
      const data = resolveMatrixCombo(matrixCombo);
      if (copy && data) {
        const pagePath = matrixPath(matrixCombo.occasion.id, matrixCombo.locationKey, lang);
        const breadcrumb = buildBreadcrumb([homeCrumb, { name: copy.h1, url: `${BASE_URL}${pagePath}` }]);
        const faqSchema = {
          "@type": "FAQPage",
          "@id": `${BASE_URL}${pagePath}#faq`,
          mainEntity: copy.faq.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        };
        const bodyFallback = `
<h1>${esc(copy.h1)}</h1>
<p>${esc(copy.intro)}</p>
<h2>${esc(copy.spotsTitle)}</h2>
<ul>
${copy.spots.map((s) => `  <li>${esc(s.name)} — ${esc(s.description)}</li>`).join("\n")}
</ul>
<h2>${esc(copy.boatsTitle)}</h2>
<p>${esc(copy.boatsIntro)}</p>
<ul>
${data.boats.map((b) => `  <li>${esc(b.name)} — ${esc(b.capacity)}</li>`).join("\n")}
</ul>
<p>${esc(copy.practicalBody)}</p>
<p><a href="https://wa.me/34611500372">${esc(copy.ctaTitle)}</a></p>
${internalLinksHtml(lang, [`activity:${matrixCombo.occasion.routeKey}`, MATRIX_LOCATION_LINK[matrixCombo.locationKey], "licensed", "captained", "pricing", "boatClub"])}
        `.trim();
        return {
          meta,
          jsonLd: { "@context": "https://schema.org", "@graph": [breadcrumb, faqSchema] },
          availableLanguages,
          bodyFallback,
        };
      }
      return { meta, availableLanguages };
    }

    // Legal texts (t.legalPages) and the /destinos index (it renders the routes page): body only, no own JSON-LD.
    const legalKey = LEGAL_PAGE_KEYS[metaKey];
    if (legalKey) return { meta, availableLanguages, bodyFallback: legalBodyHtml(lang, legalKey) };
    if (metaKey === "/garantias") return { meta, availableLanguages, bodyFallback: garantiasBodyHtml(lang) };
    if (metaKey === "/destinos") {
      const dests = await storage.getAllDestinations().catch(() => []);
      const destList = dests.length
        ? `<nav aria-label="${esc((I18N_BY_LANG[lang] ?? i18nEs).footer?.destinations ?? "")}">\n<ul>\n${dests
            .map((d) => `<li><a href="${esc(getLocalizedPath("destinationDetail", lang, { slug: d.slug }))}">${esc(d.name)}</a></li>`)
            .join("\n")}\n</ul>\n</nav>`
        : "";
      return { meta, availableLanguages, bodyFallback: [routesBodyHtml(lang), destList].filter(Boolean).join("\n") };
    }
    if (metaKey === "/condiciones-generales") {
      // The page is Spanish for every language (hardcoded JSX): the shared constants it renders (cancellation bullets,
      // guarantee disclaimer, insurance scope) are its quotable core. Mirror only what CondicionesGenerales.tsx renders.
      const cgBody = [
        "<h1>Condiciones Generales del Alquiler</h1>",
        "<h2>Cancelaciones y cambios</h2>",
        bulletsHtml(CANCELLATION_TERMS_BULLETS_ES),
        `<p>${esc(COMMERCIAL_GUARANTEE_DISCLAIMER_ES)}</p>`,
        "<h2>Seguro</h2>",
        `<p>${esc(INSURANCE_SCOPE_ES)}</p>`,
        `<p>${esc(INSURANCE_SEATS_LIMIT_ES)}</p>`,
        `<p><a href="${esc(getLocalizedPath("termsConditions", "es"))}">${esc(i18nEs.legalPages!.terms.heroTitle)}</a></p>`,
      ].join("\n");
      return { meta, availableLanguages, bodyFallback: cgBody };
    }

    return { meta, availableLanguages };
  }

  // 2. Boat detail pages: /barco/:id (metaKey is already the Spanish path form)
  const boatMatch = metaKey.match(/^\/barco\/([^/]+)$/);
  if (boatMatch) {
    const boatId = boatMatch[1];
    try {
      const boats = await storage.getAllBoats();
      const boat = boats.find(b => b.id === boatId);
      // RD 1188/2025: from 2026-10-01 the licence-free boats are no longer rented.
      // Keep the URL alive (no 404) but noindex it and drop the Product schema. Also for a hull
      // already deactivated in the CRM (Astec 400): without this it fell through to the normal
      // page and told crawlers "hasta 15 CV, con titulín, gasolina incluida".
      if (boat && !isPubliclyListed({ ...boat, isActive: true })) {
        const bd = (I18N_BY_LANG[lang] ?? i18nEs).boatDetail;
        const retiredBody = bd.retiredBody ?? i18nEs.boatDetail.retiredBody ?? "";
        const meta: SEOMeta = { title: `${boat.name} | Costa Brava Rent a Boat`, description: retiredBody };
        const bodyFallback = `
<h1>${esc(bd.retiredTitle ?? i18nEs.boatDetail.retiredTitle ?? "")}</h1>
<p>${esc(retiredBody)}</p>
<p><a href="${getLocalizedPath("home", lang)}#fleet">${esc(bd.retiredCta ?? i18nEs.boatDetail.retiredCta ?? "")}</a></p>
        `.trim();
        return { meta, hasTranslation: true, noindex: true, bodyFallback };
      }
      if (boat) {
        const licenseLabels: Record<string, [string, string]> = {
          es: ["con licencia", "sin licencia"],
          en: ["with license", "without license"],
          ca: ["amb llicència", "sense llicència"],
          fr: ["avec permis", "sans permis"],
          de: ["mit Lizenz", "ohne Lizenz"],
          nl: ["met vaarbewijs", "zonder vaarbewijs"],
          it: ["con patente", "senza patente"],
          ru: ["с лицензией", "без лицензии"],
        };
        const [withLic, withoutLic] = licenseLabels[lang] || licenseLabels.es;
        // RD 1188/2025: from 2026-10-01 the small boats are rented with the titulín, not "sin licencia".
        const withoutLicPostEra: Record<string, string> = {
          es: "hasta 15 CV, con titulín",
          en: "up to 15 HP, titulín required",
          ca: "fins a 15 CV, amb titulí",
          fr: "15 CV max, avec titulín",
          de: "bis 15 PS, mit Titulín",
          nl: "tot 15 pk, met titulín",
          it: "fino a 15 CV, con titulín",
          ru: "до 15 л.с., с titulín",
        };
        // The captained excursion has requiresLicense=false in the DB row but is NOT a licence-free
        // boat: a skipper drives, so it never reads "sin licencia" nor "hasta 15 CV".
        const licenseText = isCaptainedBoat(boat.id)
          ? (I18N_BY_LANG[lang] ?? i18nEs).nav.captained
          : boat.requiresLicense ? withLic : eraCopy(withoutLic, withoutLicPostEra[lang] ?? withoutLicPostEra.es);
        // "desde 175 € / 2 h": the real minimum block of the boat (0 placeholders ignored), from the
        // template shared with the client (shared/boatPageMeta.ts) so SSR title === hydrated title.
        const fromLabel = boatFromPriceLabel(boat.id, boat.pricing, lang);
        // Build boat-specific og:image URL. resolveBoatImagePath maps legacy DB
        // filenames (e.g. "SOLAR_450_boat_photo_xxx.png") to real /images/boats/
        // asset paths so social crawlers get a 200 instead of a 404.
        const resolvedBoatImage = resolveBoatImagePath(boat.imageUrl) || resolveBoatImagePath(boat.id);
        const boatOgImage = resolvedBoatImage ?? undefined;
        // The descriptive products ("Excursión Privada con Capitán") are the
        // name Google reads on the translated URLs; the model names come back
        // from the dictionary unchanged.
        const boatName = translateBoatText(boat.name, lang);
        // Per-language og:image:alt for social sharing. Using the translated
        // verb + boat name keeps the alt consistent with the title and avoids
        // Spanish leaking into FB/WhatsApp/Twitter previews of /en/, /fr/, etc.
        const ogImageAltByLang: Record<string, string> = {
          es: `${boatName} - Alquiler de barcos en Puerto de Blanes, Costa Brava`,
          en: `${boatName} - Boat rental at Blanes Port, Costa Brava`,
          ca: `${boatName} - Lloguer de vaixells al Port de Blanes, Costa Brava`,
          fr: `${boatName} - Location de bateaux au Port de Blanes, Costa Brava`,
          de: `${boatName} - Bootsverleih im Hafen von Blanes, Costa Brava`,
          nl: `${boatName} - Botenverhuur in de haven van Blanes, Costa Brava`,
          it: `${boatName} - Noleggio barche al Porto di Blanes, Costa Brava`,
          ru: `${boatName} - Аренда лодок в порту Бланес, Коста-Брава`,
        };
        const boatOgImageAlt = ogImageAltByLang[lang] || ogImageAltByLang.es;
        const boatOgImageWidth = boatOgImage ? BOAT_IMAGE_WIDTH : undefined;
        const boatOgImageHeight = boatOgImage ? BOAT_IMAGE_HEIGHT : undefined;
        const pageMeta = buildBoatPageMeta(boat, lang);
        const meta: SEOMeta = {
          title: pageMeta.title,
          description: pageMeta.description,
          ogImage: boatOgImage,
          ogImageAlt: boatOgImageAlt,
          ogImageWidth: boatOgImageWidth,
          ogImageHeight: boatOgImageHeight,
          ogType: "product",
        };
        const jsonLd = buildBoatProductSchema(boat, lang);
        // Preload the same webp the BoatDetailPage mini-hero renders
        // (client/src/components/BoatDetailPage.tsx:840 — loading="eager"
        // fetchPriority="high"). Without this preload the LCP image is only
        // discovered after React hydrates, adding ~7s of resource load delay.
        const heroHref = resolveBoatImagePath(BOAT_HERO_PRELOAD_ALIASES[boat.id] ?? boat.id);
        const lcpPreload: LcpPreload | undefined = heroHref
          ? { href: heroHref, imageType: "image/webp" }
          : undefined;
        // hasTranslation: true — boat detail meta (title/description/ogImageAlt)
        // is fully generated per-language by shared/boatPageMeta.ts, so
        // non-ES URLs should be indexable and self-canonical, not redirected to
        // the ES equivalent. Prior default (hasTranslation: false) caused Google
        // to see noindex + canonical→/es/barco/... on every non-Spanish boat URL.

        // SSR body fallback. Without this, GSC URL Inspection live-test rejects
        // the page because the body is empty (everything renders client-side).
        // Removed by main.tsx before React hydrates (data-cowork-seo-fallback).
        const fallbackBoatName = esc(boatName);
        const fallbackTitle = esc(meta.title);
        const fallbackDesc = esc(meta.description);
        const capacityLabels: Record<string, string> = {
          es: "personas", en: "people", ca: "persones", fr: "personnes",
          de: "Personen", nl: "personen", it: "persone", ru: "человек",
        };
        const peopleLabel = capacityLabels[lang] || capacityLabels.es;
        const fuelLabels: Record<string, [string, string]> = {
          es: ["combustible aparte", "gasolina incluida"],
          en: ["fuel apart", "fuel included"],
          ca: ["combustible a part", "gasolina inclosa"],
          fr: ["carburant en sus", "carburant inclus"],
          de: ["Kraftstoff separat", "Kraftstoff inklusive"],
          nl: ["brandstof apart", "brandstof inbegrepen"],
          it: ["carburante a parte", "carburante incluso"],
          ru: ["топливо отдельно", "топливо включено"],
        };
        const [fuelApart, fuelInc] = fuelLabels[lang] || fuelLabels.es;
        const fuelText = boatIncludesFuel(boat.id, boat.requiresLicense) ? fuelInc : fuelApart;
        const priceFromLabel = fromLabel;
        const reservaLabel: Record<string, string> = {
          es: "Reserva por WhatsApp", en: "Book via WhatsApp", ca: "Reserva per WhatsApp",
          fr: "Réservez par WhatsApp", de: "Per WhatsApp buchen", nl: "Boek via WhatsApp",
          it: "Prenota via WhatsApp", ru: "Бронирование по WhatsApp",
        };
        const ctaLabel = reservaLabel[lang] || reservaLabel.es;
        // Visible text mirrors what BoatDetailPage paints (description, spec sheet, season prices
        // with the booking cap, FAQ), all from i18n bundles and the boat row. Length is never
        // inferred from the model name: it is printed as the row stores it.
        const tBoat = I18N_BY_LANG[lang] ?? i18nEs;
        const bd = tBoat.boatDetail;
        const pp = (tBoat.pricingPage ?? i18nEs.pricingPage)!;
        const specs = (boat.specifications ?? {}) as Record<string, string | undefined>;
        const specRows = ([
          [bd.specModel, "model"], [bd.specLength, "length"], [bd.specBeam, "beam"], [bd.specEngine, "engine"],
          [bd.specFuel, "fuel"], [bd.specCapacity, "capacity"], [bd.specDeposit, "deposit"],
        ] as const)
          .filter(([, k]) => specs[k])
          .map(([label, k]) => `  <li>${esc(label)} ${esc(translateBoatSpec(specs[k] as string, lang))}</li>`)
          .join("\n");
        const maxDuration = getMaximumDuration(boat.id, new Date());
        const maxHours = maxDuration ? parseFloat(maxDuration) : Infinity;
        const hourUnit = lang === "ru" ? "ч" : lang === "nl" ? "uur" : "h";
        const seasonRows = (["BAJA", "MEDIA", "ALTA"] as const)
          .map((sk) => {
            const prices = filterActivePrices((boat.pricing as Record<string, { prices?: Record<string, number | null> } | undefined> | null)?.[sk]?.prices);
            const blocks = Object.entries(prices)
              .filter(([d]) => parseFloat(d) <= maxHours)
              .sort(([x], [y]) => parseFloat(x) - parseFloat(y))
              .map(([d, price]) => `${parseFloat(d)} ${hourUnit}: ${price} €`);
            if (blocks.length === 0) return "";
            return `  <li>${esc(pp.seasonNames[sk])} (${esc(pp.seasonLabels[sk])}): ${esc(blocks.join(", "))}</li>`;
          })
          .filter(Boolean)
          .join("\n");
        const includedItems = boatIncludedItems(boat.included, lang);
        const equipmentItems = (boat.equipment ?? []).map((i) => translateBoatText(i, lang));
        const boatDescription = (tBoat.boatDescriptions as Record<string, string> | undefined)?.[boat.id] || boat.description || "";
        const faq = buildBoatFaqFor(boat, lang);
        const isCaptained = isCaptainedBoat(boat.id);
        const relatedKeys: InternalLinkKey[] = isCaptained
          ? []
          : LICENSED_BOAT_IDS.filter((id) => id !== boat.id).slice(0, 2).map((id): InternalLinkKey => `boat:${id}`);
        const boatLinks = internalLinksHtml(lang, [
          isCaptained ? "captained" : "licensed",
          isCaptained ? "licensed" : "captained",
          "titulin",
          "pricing",
          ...relatedKeys,
          "blanes",
          "tossa",
        ]);
        const bodyFallback = `
<h1>${fallbackTitle}</h1>
<p>${fallbackDesc}</p>
<ul>
  <li><strong>${fallbackBoatName}</strong></li>
  <li>${esc(boat.capacity || "")} ${peopleLabel}</li>
  <li>${esc(licenseText)}, ${esc(fuelText)}</li>
  ${priceFromLabel ? `<li>${esc(priceFromLabel)}</li>` : ""}
</ul>
${boatLinks}
${boatDescription ? `<h2>${esc(bd.description)}</h2>\n<p>${esc(boatDescription)}</p>` : ""}
${specRows ? `<h2>${esc(bd.technicalSpecs)}</h2>\n<ul>\n${specRows}\n</ul>` : ""}
${seasonRows ? `<h2>${esc(bd.ssrPricesTitle)}</h2>\n<p>${esc(bd.ssrPricesIntro)}${maxDuration ? ` ${esc(bd.ssrMaxDuration.replace("{hours}", String(parseFloat(maxDuration))))}` : ""}</p>\n<ul>\n${seasonRows}\n</ul>` : ""}
<p>${esc(bd.priceIncludes)} ${esc(includedItems.join(", "))}. ${esc(boatIncludesFuel(boat.id, boat.requiresLicense) ? bd.fuelIncludedShort : bd.fuelNotIncludedNote)}.</p>
<p>${esc(bd.ssrInsurance)}</p>
${equipmentItems.length ? `<h2>${esc(bd.equipmentIncluded)}</h2>\n<ul>\n${equipmentItems.map((i) => `  <li>${esc(i)}</li>`).join("\n")}\n</ul>` : ""}
${faq.items.length ? `<h2>${esc(faq.title)}</h2>\n<dl>\n${faq.items.map((f) => `<dt>${esc(f.question)}</dt><dd>${esc(f.answer)}</dd>`).join("\n")}\n</dl>` : ""}
<h2>${esc(bd.whatToBringTitle)}</h2>
<ul>
${bd.whatToBringItems.map((i) => `  <li>${esc(i)}</li>`).join("\n")}
</ul>
<p>${esc(bd.whatToBringTip)}</p>
<p>${esc(bd.ssrBookingNote)}</p>
<p>${ctaLabel}: <a href="https://wa.me/34611500372">+34 611 500 372</a></p>
        `.trim();

        return { meta, jsonLd, lcpPreload, hasTranslation: true, bodyFallback };
      }
    } catch (err) {
      throw new SeoLookupError(`boat ${boatId}: ${err instanceof Error ? err.message : String(err)}`);
    }
  }

  // 3. Blog post pages: /blog/:slug (metaKey is already the Spanish path form)
  const blogMatch = metaKey.match(/^\/blog\/([^/]+)$/);
  if (blogMatch) {
    const slug = blogMatch[1];
    try {
      const posts = await storage.getAllBlogPosts();
      const post = posts.find(p => p.slug === slug && p.isPublished);
      if (post) {
        // Localized title/description/content for non-Spanish languages.
        // Falls back to Spanish defaults if translation missing.
        const titleByLang = (post.titleByLang ?? {}) as Record<string, string>;
        const excerptByLang = (post.excerptByLang ?? {}) as Record<string, string>;
        const metaDescByLang = (post.metaDescByLang ?? {}) as Record<string, string>;
        const contentByLang = (post.contentByLang ?? {}) as Record<string, string>;
        const localizedTitle = titleByLang[lang] || post.title;
        const localizedExcerpt = excerptByLang[lang] || post.excerpt || undefined;
        const localizedMetaDesc = metaDescByLang[lang] || post.metaDescription || undefined;
        const localizedContent = contentByLang[lang] || (typeof post.content === "string" ? post.content : "");

        // Build blog-specific og:image URL (resolveMediaPath returns null for
        // bare filenames so we skip the tag instead of emitting a 404 URL).
        const postOgImage = resolveMediaPath(post.featuredImage) ?? undefined;
        const publishedTime = post.publishedAt ? new Date(post.publishedAt).toISOString() : undefined;
        const modifiedTime = post.updatedAt ? new Date(post.updatedAt).toISOString() : publishedTime;
        const meta: SEOMeta = {
          title: `${localizedTitle} | Costa Brava Rent a Boat`,
          description: localizedMetaDesc || localizedExcerpt || localizedTitle,
          ogImage: postOgImage,
          ogType: "article",
          articleMeta: {
            publishedTime,
            modifiedTime,
            author: "Costa Brava Rent a Boat",
            section: (post.category as string) || "Navegacion",
            tags: Array.isArray(post.tags) ? post.tags.filter((t): t is string => typeof t === "string") : undefined,
          },
        };
        const wordCount = localizedContent.split(/\s+/).filter(Boolean).length || undefined;
        // Canonical URL is language-specific so JSON-LD url matches the actual page URL.
        const localizedBlogUrl = `${BASE_URL}/${lang}/blog/${slug}`;
        const jsonLd: Record<string, unknown> = {
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          "@id": `${localizedBlogUrl}#article`,
          headline: localizedTitle,
          description: meta.description,
          url: localizedBlogUrl,
          mainEntityOfPage: { "@type": "WebPage", "@id": localizedBlogUrl },
          datePublished: post.publishedAt || post.createdAt,
          dateModified: post.updatedAt || post.publishedAt,
          // E-E-A-T: emit Person (named author with bio + sameAs) instead of
          // Organization. Match post.author string against AUTHORS registry;
          // fall back to DEFAULT_AUTHOR for unknown / generic strings like
          // "Costa Brava Rent a Boat".
          author: (() => {
            const raw = (post.author ?? "").trim();
            const matched = Object.values(AUTHORS).find(
              (a) => a.name.toLowerCase() === raw.toLowerCase(),
            );
            const profile = matched ?? DEFAULT_AUTHOR;
            return authorToPersonSchema(profile, BASE_URL);
          })(),
          publisher: {
            "@type": "Organization",
            name: "Costa Brava Rent a Boat",
            logo: { "@type": "ImageObject", url: `${BASE_URL}/assets/og-image.png` },
          },
          inLanguage: lang,
          articleSection: (post.category as string) || "Navegacion",
        };
        if (wordCount) jsonLd.wordCount = wordCount;
        if (postOgImage) {
          const absImage = postOgImage.startsWith("http") ? postOgImage : `${BASE_URL}${postOgImage}`;
          jsonLd.image = absImage;
        }
        // Signal real translation only when titleByLang actually has content for this lang.
        const hasBlogTranslation = Boolean(
          titleByLang[lang] && typeof titleByLang[lang] === "string" && titleByLang[lang].trim(),
        );
        const nativeOverride = getNativeOverride(slug, "blog");
        // Preload the featured image using the exact same resolution the
        // blog-detail <img> uses (client/src/pages/blog-detail.tsx:815 —
        // loading="eager" fetchPriority="high"). featuredImage is passed raw
        // as src; match that here so the preload doesn't cause a double fetch.
        const lcpPreload: LcpPreload | undefined = post.featuredImage
          ? { href: post.featuredImage }
          : undefined;
        // SSR body for crawlers without JS (prod has no prerender, so this IS what GPTBot, ClaudeBot and
        // PerplexityBot read): the WHOLE post as HTML, with h2/h3, lists and links. It used to be the first 250
        // words stripped of markdown (20 % of a 1,467-word post, cut mid-sentence) while the JSON-LD declared
        // wordCount 1467. Links go through the same normaliser as blog-detail.tsx.
        const blogLinkHref = (href: string): string | null => {
          const normalized = normalizeBlogHref(href, lang);
          return normalized ? (retiredBoatTarget(normalized) ?? normalized) : null;
        };
        const excerptText = localizedExcerpt ? esc(localizedExcerpt) : "";
        const updatedAt = post.updatedAt || post.publishedAt;
        const updatedLabel = ((I18N_BY_LANG[lang] ?? i18nEs).lastUpdated ?? i18nEs.lastUpdated)?.label ?? "";
        const updatedHtml = updatedAt
          ? `<p>${esc(updatedLabel)}: <time datetime="${esc(new Date(updatedAt).toISOString().slice(0, 10))}">${esc(new Date(updatedAt).toLocaleDateString(lang, { year: "numeric", month: "long", day: "numeric", timeZone: "Europe/Madrid" }))}</time></p>`
          : "";
        const bodyFallback = `
<article>
  <h1>${esc(localizedTitle)}</h1>
  ${excerptText ? `<p><strong>${excerptText}</strong></p>` : ""}
  ${updatedHtml}
${markdownToHtml(localizedContent || "", blogLinkHref)}
  ${internalLinksHtml(lang, ["home", "licensed", "captained", "pricing", "blanes"])}
  <p><a href="https://wa.me/34611500372">+34 611 500 372</a></p>
</article>
        `.trim();
        return { meta, jsonLd, hasTranslation: hasBlogTranslation, nativeOverride, lcpPreload, bodyFallback };
      }
    } catch (err) {
      throw new SeoLookupError(`blog post: ${err instanceof Error ? err.message : String(err)}`);
    }
  }

  // 4. Destination detail pages: /destinos/:slug (metaKey is already the Spanish path form)
  const destMatch = metaKey.match(/^\/destinos\/([^/]+)$/);
  if (destMatch) {
    const slug = destMatch[1];
    try {
      const dest = await storage.getDestinationBySlug(slug);
      if (dest) {
        const destOgImage = resolveMediaPath(dest.featuredImage) ?? undefined;
        const meta: SEOMeta = {
          title: `${dest.name} | Costa Brava Rent a Boat`,
          description: dest.metaDescription || dest.description || dest.name,
          ogImage: destOgImage,
          ogType: "place",
        };

        const touristAttraction: Record<string, unknown> = {
          "@type": "TouristAttraction",
          "@id": `${BASE_URL}/destinos/${slug}#place`,
          name: dest.name,
          description: meta.description,
          url: `${BASE_URL}/destinos/${slug}`,
        };
        if (destOgImage) {
          touristAttraction.image = destOgImage.startsWith("http") ? destOgImage : `${BASE_URL}${destOgImage}`;
        }
        if (dest.coordinates) {
          try {
            const coords = typeof dest.coordinates === "string"
              ? JSON.parse(dest.coordinates)
              : dest.coordinates;
            if (coords.lat && coords.lng) {
              touristAttraction.geo = {
                "@type": "GeoCoordinates",
                latitude: coords.lat,
                longitude: coords.lng,
              };
            }
          } catch { /* ignore parsing errors */ }
        }
        touristAttraction.isAccessibleForFree = false;
        touristAttraction.touristType = ["Families", "Couples", "Adventure seekers"];

        const breadcrumb = {
          "@type": "BreadcrumbList",
          "@id": `${BASE_URL}/destinos/${slug}#breadcrumb`,
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Costa Brava Rent a Boat", item: BASE_URL },
            { "@type": "ListItem", position: 2, name: lang === "en" ? "Destinations" : "Destinos", item: `${BASE_URL}/destinos` },
            { "@type": "ListItem", position: 3, name: dest.name, item: `${BASE_URL}/destinos/${slug}` },
          ],
        };

        // Body for crawlers without JS: name, intro + distance, the sheet's Markdown, nearby points
        // and the four money/context links. dest.recommendedBoats is ignored on purpose (legacy ids).
        const isEnDest = lang === "en";
        const distance = dest.distanceFromPort
          ? ` ${isEnDest ? "Distance from the port" : "Distancia desde el puerto"}: ${esc(dest.distanceFromPort)}.`
          : "";
        const nearby = (dest.nearbyAttractions ?? []).filter(Boolean);
        const bodyFallback = `
<h1>${esc(dest.name)}</h1>
<p>${esc(dest.description)}${distance}</p>
${destinationMarkdownToHtml(dest.content ?? "")}
${nearby.length ? `<h2>${isEnDest ? "Nearby attractions" : "Atracciones cercanas"}</h2>\n<ul>\n${nearby.map((a) => `  <li>${esc(a)}</li>`).join("\n")}\n</ul>` : ""}
${internalLinksHtml(lang, ["destinations", "licensed", "captained", "blanes", "pricing"])}
        `.trim();

        return { meta, jsonLd: { "@context": "https://schema.org", "@graph": [touristAttraction, breadcrumb] }, bodyFallback };
      }
    } catch (err) {
      throw new SeoLookupError(`destination ${slug}: ${err instanceof Error ? err.message : String(err)}`);
    }
  }

  return null;
}

// Legacy routes (without lang prefix) — kept for redirect middleware to catch
const LEGACY_SPA_ROUTES = new Set([
  "/",
  "/login",
  "/onboarding",
  "/faq",
  "/privacy-policy",
  "/terms-conditions",
  "/cookies-policy",
  "/condiciones-generales",
  "/aviso-legal",
  "/accesibilidad",
  "/alquiler-barcos-blanes",
  "/alquiler-barcos-lloret-de-mar",
  "/alquiler-barcos-tossa-de-mar",
  "/alquiler-barcos-malgrat-de-mar",
  "/alquiler-barcos-santa-susanna",
  "/alquiler-barcos-calella",
  "/alquiler-barcos-cerca-barcelona",
  "/alquiler-barcos-costa-brava",
  "/boat-rental-costa-brava",
  "/barcos-sin-licencia",
  "/barcos-con-licencia",
  "/galeria",
  "/rutas",
  "/tarjetas-regalo",
  "/testimonios",
  "/precios",
  "/blog",
  // GSC 2026-05-18: /barcos movida a 301 server-side en server/seo/redirects.ts
  // (era zombie pos 65). Ya no se sirve como SPA.
  "/boat-rental-blanes",
  "/sobre-nosotros",
  "/about",
  // Lang-agnostic page intentionally served at the root (no /:lang prefix)
  // because its primary audience is AI crawlers, not localized humans.
  "/ai-citations",
  "/ai-connector",
]);

const LEGACY_DYNAMIC_PATTERNS = [
  /^\/barco\/[\w-]+$/,
  /^\/blog\/[\w-]+$/,
  /^\/destinos\/[\w-]+$/,
  /^\/cancel\/[\w-]+$/,
  /^\/crm(\/[\w-]*)?$/,
  /^\/mi-cuenta$/,
  /^\/client\/dashboard$/,
  /^\/destino\/(blanes|lloret-de-mar|tossa-de-mar)$/,
  /^\/categoria\/(sin-licencia|con-licencia)$/,
];

export function isValidSPARoute(pathname: string): boolean {
  const cleanPath = pathname.replace(/\/$/, "") || "/";

  // Root is always valid
  if (cleanPath === "/") return true;

  const segments = cleanPath.split("/").filter(Boolean);

  // Check if starts with valid lang code
  if (segments.length > 0 && isValidLang(segments[0])) {
    // /:lang/ (home)
    if (segments.length === 1) return true;

    const slug = segments[1];

    // School hub: valid only as its own language/slug pair (es/ca/en); 404 anywhere else.
    if (isSchoolHubSlug(slug)) return segments.length === 2 && getSchoolHubPath(segments[0]) === cleanPath;

    // Try to resolve as a known page slug
    const resolved = resolveSlug(slug);
    if (resolved) {
      // /:lang/:slug (static page). /es/barco and /es/cancel have no page without their
      // param: the SPA renders its 404, so the server must not answer 200 (soft 404).
      if (segments.length === 2) return !DETAIL_ONLY_PAGE_KEYS.includes(resolved.pageKey);
      // /:lang/:slug/:param: only dynamic routes (boat, blog post, destination, cancel, crm tab).
      // /es/barcos-con-licencia/x is not a page.
      if (segments.length === 3) return DYNAMIC_PAGE_KEYS.includes(resolved.pageKey);
    }

    // Programmatic matrix pages (occasion × location) — slugs live outside ROUTE_SLUGS
    if (OCCASION_MATRIX_ENABLED && segments.length === 2 && resolveMatrixSlug(slug)) return true;

    // CRM with optional tab: /:lang/crm/:tab?
    if (slug === "crm" && segments.length <= 3) return true;

    return false;
  }

  // Legacy routes (without lang prefix) — serve as 200 so redirect middleware can catch them
  if (LEGACY_SPA_ROUTES.has(cleanPath)) return true;
  return LEGACY_DYNAMIC_PATTERNS.some(pattern => pattern.test(cleanPath));
}

export async function serveWithSEO(
  req: Request,
  res: Response,
  distPath: string
): Promise<void> {
  try {
    // Trailing slash redirect (except root and /:lang/ which is acceptable)
    if (req.path !== "/" && req.path.endsWith("/")) {
      const parts = req.path.split("/").filter(Boolean);
      // Allow trailing slash for /:lang/ (home page) — strip for everything else
      if (!(parts.length === 1 && isValidLang(parts[0]))) {
        const clean = req.path.slice(0, -1);
        const qs = req.originalUrl.includes("?") ? req.originalUrl.substring(req.originalUrl.indexOf("?")) : "";
        res.set("Cache-Control", "public, max-age=31536000, immutable");
        return res.redirect(301, clean + qs);
      }
    }

    const parsedUrl = new URL(req.originalUrl, "http://localhost");
    const pathname = parsedUrl.pathname;

    // Extract language from URL path (/:lang/...)
    const pathParts = pathname.split("/").filter(Boolean);
    const pathLang = pathParts[0];

    let lang: LangCode;
    if (isValidLang(pathLang)) {
      lang = pathLang as LangCode;
    } else {
      // Legacy URL without lang prefix — use ?lang= param or default to es
      const legacyLang = parsedUrl.searchParams.get("lang");
      lang = (legacyLang && isValidLang(legacyLang)) ? legacyLang as LangCode : "es";
    }

    // A slug that belongs to another language than the URL prefix (/fr/alquiler-barcos-tossa-de-mar,
    // /de/barco/excursion-privada) duplicated the localized page under a second URL: 301 to the real one.
    if (isForeignLanguageSlug(pathname)) {
      const target = localizedAlternatePath(pathname, lang);
      if (target !== pathname) {
        res.set("Cache-Control", "public, max-age=3600");
        return res.redirect(301, target + parsedUrl.search);
      }
    }

    // Prerendered HTML is served by prerenderedMiddleware (mounted BEFORE this
    // catch-all in serveStatic) — the redundant inline check that lived here
    // had a /:lang/ trailing-slash mismatch and was removed 2026-06-10.

    // The canonical URL is the full localized path (e.g. /fr/location-bateau-blanes).
    // Home pages (root or /:lang[/?]) canonicalize to "/${lang}/" with trailing slash;
    // internal routes strip the trailing slash (e.g. /es/alquiler-barcos-blanes).
    const isHomePath = pathname === "/" || /^\/[a-z]{2}\/?$/.test(pathname);
    const canonicalPath = isHomePath ? `/${lang}/` : pathname.replace(/\/$/, "");
    const canonicalUrl = canonicalPath;

    const resolved = await resolveMeta(canonicalPath, lang);
    if (resolved && NOINDEX_STATIC_PATHS.has(pathToStaticMetaKey(canonicalPath).metaKey)) resolved.noindex = true;
    if (resolved) {
      // Decide indexability and canonical target up front so both the cache hit
      // and miss paths emit a consistent Link header + X-Robots-Tag.
      const { noindex, canonicalOverride } = computeTranslationIndex(
        canonicalPath,
        lang,
        resolved.hasTranslation ?? false,
        resolved.nativeOverride,
      );
      const canonicalTarget = canonicalOverride || canonicalUrl;

      // Thin-content guard: a page that's otherwise indexable but that real GA4
      // engagement shows users bounce off gets auto-noindex'd. Skipped when the
      // page is already noindex, and exempt for strategically critical "money"
      // pages (home, category, location landings, boat detail — see
      // isThinGuardExempt). Fail-safe (errors → not noindex). Cached 1h, so this
      // is a Map lookup on the hot path after the first request per page.
      const { metaKey: thinGuardMetaKey } = pathToStaticMetaKey(canonicalPath);
      const effectiveNoindex =
        noindex || !!resolved.noindex || (await shouldNoindexThinContent(canonicalPath, thinGuardMetaKey));

      // Check LRU cache for pre-injected HTML (avoids 9+ regex replacements).
      // Key includes the index decision so a thin/healthy flip can't serve stale robots.
      // The era is part of the key so the RD 1188/2025 switch at Madrid midnight cannot serve cached pre-era HTML.
      const cacheKey = `${canonicalPath}:${lang}:${effectiveNoindex ? "n" : "i"}:${isLicenseFreeEraActive() ? "pre" : "post"}`;
      const cachedHtml = getCachedInjectedHtml(cacheKey);
      if (cachedHtml) {
        res.set("Content-Type", "text/html; charset=utf-8");
        res.set("Content-Language", lang);
        res.set("Cache-Control", "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400");
        res.set("X-SEO-Cache", "HIT");
        res.set("Link", `<${BASE_URL}${canonicalTarget}>; rel="canonical"`);
        if (effectiveNoindex) res.set("X-Robots-Tag", "noindex, follow");
        res.send(cachedHtml);
        return;
      }

      // Override with DB-sourced meta if available (seo_meta table)
      const { metaKey } = pathToStaticMetaKey(canonicalPath);
      const dbMeta = await getDbMeta(metaKey, lang);
      if (dbMeta) {
        if (dbMeta.title) {
          resolved.meta.title = dbMeta.title;
          if (!resolved.meta.ogTitle || resolved.meta.ogTitle === resolved.meta.title) {
            resolved.meta.ogTitle = dbMeta.title;
          }
        }
        if (dbMeta.description) {
          resolved.meta.description = dbMeta.description;
          if (!resolved.meta.ogDescription || resolved.meta.ogDescription === resolved.meta.description) {
            resolved.meta.ogDescription = dbMeta.description;
          }
        }
      }
      const baseHtml = await getBaseHtml(distPath);
      let html = injectMeta(
        baseHtml,
        resolved.meta,
        canonicalUrl,
        resolved.jsonLd,
        lang,
        resolved.availableLanguages,
        effectiveNoindex,
        canonicalOverride,
        resolved.lcpPreload ?? landingHeroPreload(pathToStaticMetaKey(canonicalPath).metaKey),
        resolved.suppressHreflang ?? false,
      );
      // SSR body fallback for crawlers (boat detail + future routes that opt in)
      if (resolved.bodyFallback || resolved.heroShell) {
        html = injectBodyFallback(html, resolved.bodyFallback ?? "", resolved.heroShell);
      }

      // Cache the final injected HTML
      setCachedInjectedHtml(cacheKey, html);

      res.set("Content-Type", "text/html; charset=utf-8");
      res.set("Content-Language", lang);
      res.set("Cache-Control", "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400");
      res.set("X-SEO-Cache", "MISS");
      res.set("Link", `<${BASE_URL}${canonicalTarget}>; rel="canonical"`);
      if (effectiveNoindex) res.set("X-Robots-Tag", "noindex, follow");
      res.send(html);
    } else {
      // Dynamic content routes that resolveMeta couldn't match
      // are genuinely non-existent — return 404 to avoid soft 404 indexing issues.
      // Any language: /es/barco/x, /en/boat/x, /fr/bateau/x, /de/boot/x... and legacy /(blog|barco|destinos)/x.
      const isDynamicContentRoute = isDynamicContentPath(pathname);
      const status = isDynamicContentRoute ? 404 : (isValidSPARoute(pathname) ? 200 : 404);

      // App screens (login, account, CRM, booking, cancel link): valid for the SPA but never search results.
      // Same shell, robots=noindex both in the meta and in the header.
      if (status === 200 && isAppPagePath(pathname)) {
        try {
          const appHtml = (await getBaseHtml(distPath))
            .replace(/<html lang="[^"]*">/, `<html lang="${esc(lang)}">`)
            .replace(/<meta name="robots" content="[^"]*">/, `<meta name="robots" content="noindex, nofollow">`)
            .replace(/<link rel="canonical" href="[^"]*">/, "");
          res.status(200);
          res.set("Content-Type", "text/html; charset=utf-8");
          res.set("Content-Language", lang);
          res.set("Cache-Control", "no-cache");
          res.set("X-Robots-Tag", "noindex, nofollow");
          res.send(appHtml);
          return;
        } catch {
          // Fall through to the raw shell below.
        }
      }

      // On 404, inject lang-aware meta + noindex so crawlers don't index the
      // soft-404 under the Spanish homepage title (which was the old behaviour
      // because sendFile served raw index.html with its hardcoded ES <title>).
      if (status === 404) {
        try {
          const notFound = get404Meta(lang);
          const baseHtml = await getBaseHtml(distPath);
          const html = injectMeta(
            baseHtml,
            { title: notFound.title, description: notFound.description },
            pathname,
            undefined, // no JSON-LD — 404 is not a real content page
            lang,
            undefined,
            true, // noindex
          );
          res.status(404);
          res.set("Content-Type", "text/html; charset=utf-8");
          res.set("Content-Language", lang);
          res.set("X-Robots-Tag", "noindex, follow");
          res.send(html);
          return;
        } catch {
          // Fall through to raw sendFile if injection fails.
        }
      }

      res.status(status).sendFile(path.resolve(distPath, "index.html"));
    }
  } catch (err) {
    const parsedUrl = new URL(req.originalUrl, "http://localhost");
    // A failed lookup on a boat, post or destination URL is a TEMPORARY error: 503 + Retry-After, never cached.
    // (404 would de-index a live URL; the raw shell at 200 would be a soft 404 with the home's title.)
    if (err instanceof SeoLookupError || isDynamicContentPath(parsedUrl.pathname)) {
      logger.error("seo: content lookup failed, answering 503", { path: parsedUrl.pathname, error: err instanceof Error ? err.message : String(err) });
      res.status(503);
      res.set("Retry-After", "120");
      res.set("Cache-Control", "no-store");
      res.set("X-Robots-Tag", "noindex");
      res.sendFile(path.resolve(distPath, "index.html"), { cacheControl: false });
      return;
    }
    const status = isValidSPARoute(parsedUrl.pathname) ? 200 : 404;
    res.status(status).sendFile(path.resolve(distPath, "index.html"));
  }
}
