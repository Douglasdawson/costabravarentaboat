// Unified operating constants for Costa Brava Rent a Boat
// All times are in Europe/Madrid timezone

// Operating hours (Madrid timezone)
export const OPERATING_START_HOUR = 9;
export const OPERATING_END_HOUR = 20;

/** Turnaround between two rentals of the same boat: it comes back, gets cleaned and prepared. Set by Ivan, 2026-12-26. */
export const TURNAROUND_MINUTES = 30;

// Season months (1-indexed)
export const SEASON_START_MONTH = 4; // April
export const SEASON_END_MONTH = 10; // October

// Season year shown in titles and JSON-LD dates (April to October). Nov-Dec point at the
// NEXT season, because the current one has already closed. Single source for the server
// (seoInjector, robots) and the client (seo-config, seo-schemas): they used to keep copies.
export function getSeasonYear(now: Date = new Date()): number {
  return now.getMonth() >= 10 ? now.getFullYear() + 1 : now.getFullYear();
}
export const SEASON_YEAR = getSeasonYear();

// RD 1188/2025 (BOE 2025-12-30): from October 1, 2026 every rental customer must hold a
// nautical qualification. The 5 m / 15 HP exemption of RD 875/2014 survives for privately
// owned boats only. Last day the license-free rental offer is legal:
export const LICENSE_FREE_LAST_DAY = "2026-09-30";

// True while the license-free offer is still legal. Drives the dual copy on the homepage:
// on October 1 the "until Sept 30" messaging switches itself off with no code change.
// NOTE: prerendered snapshots freeze the HTML at build time, so a redeploy is still needed
// on 2026-10-01 for the static snapshots to catch up.
export function isLicenseFreeEraActive(now: Date = new Date()): boolean {
  // sv-SE renders YYYY-MM-DD; the timeZone keeps the switch on Madrid midnight, not UTC.
  return now.toLocaleDateString("sv-SE", { timeZone: "Europe/Madrid" }) <= LICENSE_FREE_LAST_DAY;
}

// Pick the copy for the current era: `pre` while the license-free offer is still legal,
// `post` from 2026-10-01 (Europe/Madrid). One helper so every dual surface (SSR meta,
// i18n copy, boat labels) flips on the same clock and nobody re-implements the date test.
export function eraCopy<T>(pre: T, post: T, now: Date = new Date()): T {
  return isLicenseFreeEraActive(now) ? pre : post;
}

// Native-language bodies of Lloret, Costa Brava and the satellite towns (server/seoInjector.ts). They change what
// Google reads on the landings whose home/landing split the GSC readings of 2026-12-08 and 2026-12-22 are measuring,
// so they stay off until the day after the first reading. The SSR cache lives 5 minutes: no redeploy needed.
export const TOWN_BODIES_FROM = "2026-12-09";
export function townBodiesLive(now: Date = new Date()): boolean {
  return now.toLocaleDateString("sv-SE", { timeZone: "Europe/Madrid" }) >= TOWN_BODIES_FROM;
}

// Normalize customer-typed names ("Raul RIVELLES GARCIA" -> "Raul Rivelles Garcia").
// Capitalizes after space, hyphen and apostrophe; caseless scripts (Chinese) pass through.
export function formatPersonName(raw: string): string {
  return raw
    .trim()
    .replace(/\s+/g, " ")
    .toLocaleLowerCase("es")
    .replace(/(^|[\s\-'])\p{L}/gu, m => m.toLocaleUpperCase("es"));
}
