/**
 * Public MCP tools. All read-only: nothing is booked, held or charged, and no personal data is
 * asked for. The customer sends the booking request on our own form (get_booking_link).
 *
 * Every tool needs a title and annotations: the ChatGPT and Claude directories reject it
 * otherwise (guarded by tools.test.ts).
 */

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import {
  BOAT_DATA,
  BASELINE_INACTIVE_BOAT_IDS,
  boatDataRequiresLicense,
  boatIncludesFuel,
  isCaptainedBoat,
  isPubliclyListed,
  type BoatData,
} from "../../../shared/boatData.js";
import { boatRoutes } from "../../../shared/routesData.js";
import { NAUTICAL_GLOSSARY_ES } from "../../../shared/nauticalGlossary.js";
import {
  calculatePricingBreakdown,
  type Duration,
} from "../../../shared/pricing.js";
import { storage } from "../../storage/index.js";
import { logger } from "../../lib/logger.js";
import { freeSlots, getMadridTime } from "../../routes/availability.js";
import { getFaqItems } from "../../seoInjector.js";
import { getLocalizedPath } from "../../../shared/i18n-routes.js";
import type { LangCode } from "../../../shared/seoConstants.js";
import { SEASON_START_MONTH, SEASON_END_MONTH } from "../../../shared/constants.js";

const BASE_URL = process.env.BASE_URL || "https://www.costabravarentaboat.com";

const TEXT = (obj: unknown) => ({
  content: [{ type: "text" as const, text: JSON.stringify(obj, null, 2) }],
});

/** A failure of ours is reported as a failure, never as "nothing available". */
const FAIL = (text: string) => ({ isError: true, content: [{ type: "text" as const, text }] });

const READ_ONLY = { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false } as const;

const LANG = z.enum(["es", "en", "ca", "fr", "de", "nl", "it", "ru"]);
const DATE = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Date must be YYYY-MM-DD");

/** Loopback, so our own calls do not spend the general per-IP limit (see server/index.ts). */
const selfUrl = (path: string) => `http://127.0.0.1:${process.env.PORT || "5000"}${path}`;

/** utm_source of the links, by client. Web requests store it (whatsapp_inquiries.utm_source). */
export function mcpSource(ua: string | null): string {
  if (/openai|chatgpt/i.test(ua ?? "")) return "chatgpt.com";
  if (/claude|anthropic/i.test(ua ?? "")) return "claude.ai";
  return "mcp";
}

const fold = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

/** The FAQ entries that contain the most words of the query. */
export function matchFaq<T extends { question: string; answer: string }>(items: T[], query: string): T[] {
  const words = fold(query).split(/[^\p{L}\p{N}]+/u).filter((w) => w.length > 2);
  if (words.length === 0) return items;
  const scored = items.map((item) => {
    const q = fold(item.question);
    const a = fold(item.answer);
    return { item, score: words.reduce((n, w) => n + (q.includes(w) ? 2 : a.includes(w) ? 1 : 0), 0) };
  });
  return scored.filter((s) => s.score > 0).sort((x, y) => y.score - x.score).map((s) => s.item);
}

export interface ToolContext {
  ip: string | null;
  userAgent: string | null;
}

// -- helpers -----------------------------------------------------------------

function parseCapacity(raw: string | number | undefined): number {
  if (typeof raw === "number") return raw;
  if (!raw) return 5;
  const match = String(raw).match(/\d+/);
  return match ? Number(match[0]) : 5;
}

function lowestHourlyPrice(b: BoatData): number {
  const low = b.pricing?.BAJA?.prices ?? {};
  if (typeof low["1h"] === "number") return low["1h"];
  if (typeof low["2h"] === "number") return Math.round(low["2h"] / 2);
  if (typeof low["4h"] === "number") return Math.round(low["4h"] / 4);
  return 70;
}

// Canonical licence flag: the captained excursion needs none (it is not "licensed").
function requiresLicense(b: BoatData): boolean {
  return boatDataRequiresLicense(b) && !isCaptainedBoat(b.id);
}

// Boats offered today. After 2026-10-01 the retired licence-free hulls drop out.
function listedBoats(): BoatData[] {
  return Object.values(BOAT_DATA).filter((b) =>
    isPubliclyListed({
      id: b.id,
      requiresLicense: boatDataRequiresLicense(b),
      isActive: !BASELINE_INACTIVE_BOAT_IDS.includes(b.id),
    }),
  );
}

// Cheapest published block (licensed boats and the excursion start at 2 h, so a
// per-hour figure would misstate the real "from" price).
function cheapestBlock(b: BoatData): { priceEur: number; hours: number } {
  const entries = Object.entries(b.pricing?.BAJA?.prices ?? {})
    .map(([k, v]) => ({ hours: parseInt(k, 10), priceEur: v }))
    .filter((e) => e.hours > 0 && e.priceEur > 0)
    .sort((a, c) => a.priceEur - c.priceEur);
  return entries[0] ?? { priceEur: 0, hours: 0 };
}

/** Shortest rental on sale: 2 h for the licensed boats and the captained trip. */
function shortestRentalHours(b: BoatData): number {
  const hours = Object.entries(b.pricing?.BAJA?.prices ?? {}).filter(([, v]) => v > 0).map(([k]) => parseInt(k, 10));
  return hours.length ? Math.min(...hours) : 1;
}

const boatUrl = (id: string, lang: LangCode) => `${BASE_URL}${getLocalizedPath("boatDetail", lang, { slug: id })}`;

function boatSummary(b: BoatData, lang: LangCode) {
  return {
    id: b.id,
    name: b.name,
    subtitle: b.subtitle,
    capacity: parseCapacity(b.specifications.capacity),
    length: b.specifications.length,
    engine: b.specifications.engine,
    licenseRequired: requiresLicense(b),
    fromPricePerHourEur: lowestHourlyPrice(b),
    fromPriceEur: cheapestBlock(b).priceEur,
    fromPriceBlockHours: cheapestBlock(b).hours,
    captained: isCaptainedBoat(b.id),
    fuelIncluded: boatIncludesFuel(b.id, requiresLicense(b)),
    deposit: b.specifications.deposit,
    features: b.features?.slice(0, 6) ?? [],
    detailUrl: boatUrl(b.id, lang),
  };
}

interface SearchRow { type: string; sourceId?: string; title: string; snippet: string; url: string; lang?: string }

/** One search hit without the ranking internals, linking to the customer's language when the page has it. */
export function searchResult(r: SearchRow, lang: LangCode) {
  const url =
    r.type === "boat" && r.sourceId ? boatUrl(r.sourceId, lang)
    : r.type === "blog" && r.sourceId ? `${BASE_URL}${getLocalizedPath("blogDetail", "es", { slug: r.sourceId })}`
    : r.url;
  return { type: r.type, title: r.title, snippet: r.snippet, url, lang: r.lang };
}

const INFO_FIELDS = ["name", "legalName", "description", "url", "telephone", "email", "address", "geo", "openingHours", "openingSeason", "priceRange", "aggregateRating", "availableLanguage"] as const;

/** The full graph is ~47 KB (reviews, products, policies): the other tools already give that. */
export function businessInfo(graph: Array<Record<string, unknown>>): Record<string, unknown> | null {
  const node = graph.find((n) => n["@type"] === "LocalBusiness");
  return node ? Object.fromEntries(INFO_FIELDS.filter((k) => node[k] != null).map((k) => [k, node[k]])) : null;
}

// ===========================================================================
export function registerPublicTools(server: McpServer, ctx: ToolContext): void {

  // -------------------------------------------------------------------------
  // 1) search_boats
  // -------------------------------------------------------------------------
  server.registerTool(
    "search_boats",
    {
      title: "Search boats",
      description: "Search the fleet by free-text query, minimum capacity, license requirement and/or maximum hourly price. Returns boat summaries with detail URLs.",
      inputSchema: {
      query: z.string().max(120).optional().describe("Free-text match against name, subtitle, description, features"),
      minCapacity: z.number().int().min(1).max(20).optional().describe("Minimum people the boat must hold"),
      licenseRequired: z.boolean().optional().describe("true = only boats you drive yourself with the Licencia de Navegacion (LN, enough for all of them), false = no licence needed from the customer (captained excursion), omit = any"),
      maxPricePerHourEur: z.number().int().min(1).max(1000).optional().describe("Maximum low-season price per hour in EUR"),
      limit: z.number().int().min(1).max(20).optional(),
      lang: LANG.default("en").describe("Language of the customer, for the links"),
    },
      annotations: { title: "Search boats", ...READ_ONLY },
    },
    async (args) => {
      const all = listedBoats();
      const q = args.query?.trim().toLowerCase();
      const matched = all.filter((b) => {
        if (args.minCapacity != null && parseCapacity(b.specifications.capacity) < args.minCapacity) return false;
        if (args.licenseRequired !== undefined && requiresLicense(b) !== args.licenseRequired) return false;
        if (args.maxPricePerHourEur != null && lowestHourlyPrice(b) > args.maxPricePerHourEur) return false;
        if (q) {
          const blob = [b.name, b.subtitle, b.description, ...(b.features ?? []), ...(b.equipment ?? [])]
            .join(" ")
            .toLowerCase();
          if (!blob.includes(q)) return false;
        }
        return true;
      });
      const limit = args.limit ?? 10;
      return TEXT({
        total: matched.length,
        returned: Math.min(matched.length, limit),
        results: matched.slice(0, limit).map((b) => boatSummary(b, args.lang)),
      });
    },
  );

  // -------------------------------------------------------------------------
  // 2) check_availability
  // -------------------------------------------------------------------------
  server.registerTool(
    "check_availability",
    {
      title: "Check availability",
      description: "Free departure times of one boat on one date, with the longest rental in hours from each. Reads the live reservations. The team still confirms every request, so say 'free right now', not 'booked'. Season: April to October.",
      inputSchema: {
      boatId: z.string().min(1).max(64).describe("Boat id, exactly as returned by search_boats"),
      date: DATE,
    },
      annotations: { title: "Check availability", ...READ_ONLY },
    },
    async ({ boatId, date }) => {
      const boat = listedBoats().find((b) => b.id === boatId);
      if (!boat) return FAIL("Unknown boat. Use search_boats to get the current ids.");
      const [y, m, d] = date.split("-").map(Number);
      const day = new Date(y, m - 1, d);
      if (day.getMonth() !== m - 1 || day.getDate() !== d) return FAIL("That date does not exist.");
      const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Madrid" }).format(new Date());
      if (date < today) return FAIL("That date is in the past.");
      if (m < SEASON_START_MONTH || m > SEASON_END_MONTH) {
        return TEXT({ boatId, date, status: "off_season", freeDepartures: [], note: "Boats are rented from April to October." });
      }
      if (day.getTime() > Date.now() + 365 * 86400000) return FAIL("Availability can only be checked up to one year ahead.");
      try {
        const booked = (await storage.getDailyBookings(boatId, day, undefined, true)).map((b) => {
          const s = getMadridTime(new Date(b.startTime));
          const e = getMadridTime(new Date(b.endTime));
          return { start: s.hours + s.minutes / 60, end: e.hours + e.minutes / 60 };
        });
        const shortest = shortestRentalHours(boat);
        const freeDepartures = freeSlots(booked)
          .filter((s) => s.maxDuration >= shortest)
          .map((s) => ({ time: s.time, maxHours: s.maxDuration }));
        return TEXT({
          boatId,
          date,
          status: freeDepartures.length ? "free" : "full",
          shortestRentalHours: shortest,
          freeDepartures,
          nextStep: "Use get_pricing_calendar for the price and get_booking_link to send the customer to the request form.",
        });
      } catch (err) {
        logger.warn("[mcp-public] check_availability failed", { err: err instanceof Error ? err.message : String(err) });
        return FAIL("Availability could not be read right now. This does not mean the boat is free or taken: try again in a moment.");
      }
    },
  );

  // -------------------------------------------------------------------------
  // 3) get_pricing_calendar
  // -------------------------------------------------------------------------
  server.registerTool(
    "get_pricing_calendar",
    {
      title: "Get prices by date",
      description: "Per-day pricing for a boat+duration over a date range (max 120 days). Shows base price and final price after any active overrides (weekend surcharge, seasonal events).",
      inputSchema: {
      boatId: z.string().min(1),
      from: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
      to: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
      duration: z.enum(["1h", "2h", "3h", "4h", "6h", "8h"]),
    },
      annotations: { title: "Get prices by date", ...READ_ONLY },
    },
    async (args) => {
      try {
        const overrides = await storage.loadActiveOverridesForRange(args.from, args.to, args.boatId);
        const fromDate = new Date(`${args.from}T00:00:00Z`);
        const toDate = new Date(`${args.to}T00:00:00Z`);
        const rangeDays = Math.floor((toDate.getTime() - fromDate.getTime()) / 86400000) + 1;
        if (rangeDays < 1 || rangeDays > 120) {
          return FAIL("The range must be between 1 and 120 days.");
        }
        const days: Array<Record<string, unknown>> = [];
        for (let i = 0; i < rangeDays; i++) {
          const day = new Date(fromDate.getTime() + i * 86400000);
          const dateStr = day.toISOString().slice(0, 10);
          try {
            const b = calculatePricingBreakdown(args.boatId, day, args.duration as Duration, [], [], overrides);
            days.push({
              date: dateStr,
              basePrice: b.basePriceBeforeOverride ?? b.basePrice,
              finalPrice: b.basePrice,
              hasOverride: !!b.appliedOverride,
              overrideLabel: b.appliedOverride?.label,
            });
          } catch {
            days.push({ date: dateStr, available: false, reason: "out_of_season_or_unknown_boat" });
          }
        }
        return TEXT({ boatId: args.boatId, duration: args.duration, days });
      } catch (err) {
        logger.warn("[mcp-public] get_pricing_calendar failed", { err: err instanceof Error ? err.message : String(err) });
        return FAIL("Prices could not be read right now. Try again in a moment.");
      }
    },
  );

  // -------------------------------------------------------------------------
  // 4) list_routes
  // -------------------------------------------------------------------------
  server.registerTool(
    "list_routes",
    {
      title: "List sea routes",
      description: "List the 5 maritime routes departing from Puerto de Blanes: GPS waypoints, distance, estimated time, difficulty and highlights.",
      inputSchema: {},
      annotations: { title: "List sea routes", ...READ_ONLY },
    },
    async () => {
      const enriched = boatRoutes.map((r) => ({
        id: r.id,
        name: r.descriptions.en.name,
        nameEs: r.descriptions.es.name,
        description: r.descriptions.en.description,
        distance: r.distance,
        estimatedTime: r.estimatedTime,
        difficulty: r.difficulty,
        coordinates: r.coordinates,
        highlights: r.highlights,
      }));
      return TEXT({ count: enriched.length, routes: enriched });
    },
  );

  // -------------------------------------------------------------------------
  // 5) get_faq
  // -------------------------------------------------------------------------
  server.registerTool(
    "get_faq",
    {
      title: "Search frequent questions",
      description: "Search the frequent questions about renting: licence, deposit, fuel, cancellation, bad weather, children, pets, what to bring. Returns questions and answers.",
      inputSchema: {
      query: z.string().max(200).optional().describe("Words to look for, in the language given in lang"),
      lang: LANG.default("en").describe("Language of the answers"),
      limit: z.number().int().min(1).max(20).default(5),
    },
      annotations: { title: "Search frequent questions", ...READ_ONLY },
    },
    async ({ query, lang, limit }) => {
      try {
        const matches = matchFaq(await getFaqItems(lang), query ?? "");
        return TEXT({ total: matches.length, results: matches.slice(0, limit), faqUrl: `${BASE_URL}${getLocalizedPath("faq", lang)}` });
      } catch (err) {
        logger.warn("[mcp-public] get_faq failed", { err: err instanceof Error ? err.message : String(err) });
        return FAIL("The frequent questions could not be read right now.");
      }
    },
  );

  // -------------------------------------------------------------------------
  // 6) search_knowledge
  // -------------------------------------------------------------------------
  server.registerTool(
    "search_knowledge",
    {
      title: "Search guides and articles",
      description: "Free-text search across boats, FAQs, glossary terms and routes. Returns ranked results with snippets and links.",
      inputSchema: {
      query: z.string().min(2).max(200),
      limit: z.number().int().min(1).max(20).default(5),
      lang: LANG.default("en").describe("Language of the customer. Articles exist in Spanish; each result says its language"),
    },
      annotations: { title: "Search guides and articles", ...READ_ONLY },
    },
    async (args) => {
      try {
        const res = await fetch(selfUrl(`/api/ai-search?${new URLSearchParams({ q: args.query, limit: String(args.limit), lang: args.lang, text_only: "1" })}`));
        if (!res.ok) return FAIL("The search failed. Try again in a moment.");
        const data = (await res.json()) as { results?: SearchRow[] };
        return TEXT({ results: (data.results ?? []).map((r) => searchResult(r, args.lang)) });
      } catch (err) {
        logger.warn("[mcp-public] search_knowledge failed", { err: err instanceof Error ? err.message : String(err) });
        return FAIL("The search failed. Try again in a moment.");
      }
    },
  );

  // -------------------------------------------------------------------------
  // 7) get_business_info
  // -------------------------------------------------------------------------
  server.registerTool(
    "get_business_info",
    {
      title: "Get business information",
      description: "Contact details, address, opening hours, season, price range, languages and live Google rating of Costa Brava Rent a Boat.",
      inputSchema: {
      lang: z.enum(["es", "en", "ca", "fr", "de", "nl", "it", "ru"]).optional(),
    },
      annotations: { title: "Get business information", ...READ_ONLY },
    },
    async (args) => {
      try {
        const url = selfUrl(`/api/ai-context${args.lang ? `?lang=${args.lang}` : ""}`);
        const res = await fetch(url);
        if (!res.ok) return FAIL("The business information could not be read right now.");
        const data = (await res.json()) as { "@graph"?: Array<Record<string, unknown>> };
        const info = businessInfo(data["@graph"] ?? []);
        if (!info) return FAIL("The business information could not be read right now.");
        return TEXT(info);
      } catch (err) {
        logger.warn("[mcp-public] get_business_info failed", { err: err instanceof Error ? err.message : String(err) });
        return FAIL("The business information could not be read right now.");
      }
    },
  );

  // -------------------------------------------------------------------------
  // 8) get_booking_link
  // -------------------------------------------------------------------------
  server.registerTool(
    "get_booking_link",
    {
      title: "Get booking request link",
      description: "Link to our booking request form with the boat, date, time and duration already filled in. It books nothing and holds nothing: the customer adds their details there and the team confirms, normally within 24 hours. There is no online payment.",
      inputSchema: {
      boatId: z.string().min(1).max(64).describe("Boat id, exactly as returned by search_boats"),
      date: DATE,
      time: z.string().regex(/^([01]\d|2[0-3]):[03]0$/, "Time must be HH:00 or HH:30").optional().describe("Departure time, from check_availability"),
      duration: z.enum(["1h", "2h", "3h", "4h", "6h", "8h"]).optional(),
      lang: LANG.default("en").describe("Language of the customer"),
    },
      annotations: { title: "Get booking request link", ...READ_ONLY },
    },
    async ({ boatId, date, time, duration, lang }) => {
      if (!listedBoats().some((b) => b.id === boatId)) return FAIL("Unknown boat. Use search_boats to get the current ids.");
      const params = new URLSearchParams({
        boat: boatId,
        date,
        ...(time ? { time } : {}),
        ...(duration ? { duration } : {}),
        utm_source: mcpSource(ctx.userAgent),
        utm_medium: "mcp",
      });
      return TEXT({
        bookingUrl: `${BASE_URL}${getLocalizedPath("booking", lang)}?${params}`,
        howItWorks: "The customer sends a request on that page. The team confirms it, normally within 24 hours. Nothing is booked until then.",
      });
    },
  );

  // -------------------------------------------------------------------------
  // 9) get_glossary
  // -------------------------------------------------------------------------
  server.registerTool(
    "get_glossary",
    {
      title: "Get nautical glossary",
      description: "Return the 18-term nautical glossary (LNB, PER, milla náutica, fondear, eslora, cala, etc.) with full definitions in Spanish. Useful for answering 'what is X' style queries with authoritative wording.",
      inputSchema: {},
      annotations: { title: "Get nautical glossary", ...READ_ONLY },
    },
    async () => {
      return TEXT({
        count: NAUTICAL_GLOSSARY_ES.length,
        terms: NAUTICAL_GLOSSARY_ES.map((t) => ({
          term: t.term,
          definition: t.definition,
          category: t.category,
        })),
      });
    },
  );
}
