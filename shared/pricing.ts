// Pricing utility for Costa Brava Rent a Boat seasonal pricing system
import { BOAT_DATA, EXTRA_PACKS, boatDataRequiresLicense, isCaptainedBoat, type BoatData } from './boatData';
import { SEASON_START_MONTH, SEASON_END_MONTH } from './constants';

export type Season = 'BAJA' | 'MEDIA' | 'ALTA';
export type Duration = '1h' | '2h' | '3h' | '4h' | '6h' | '8h';

/** Weekend surcharge factor: +15% on Saturdays and Sundays */
export const WEEKEND_SURCHARGE_FACTOR = 1.15;

/**
 * Round a price to the nearest multiple of 10 (e.g. 231 → 230, 235 → 240, 244 → 240).
 * Applied to outputs of weekend-surcharge and override calculations so the
 * customer never sees ugly figures like 187.5€ or 224.9€. Catalog base prices
 * (e.g. 85€, 135€) are NOT rounded — they're the owner's authored numbers.
 */
function roundToNearestTen(n: number): number {
  return Math.round(n / 10) * 10;
}

const DAY_NAME_TO_NUMBER: Record<string, number> = {
  Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6,
};

/**
 * Get the weekday number in Madrid timezone (0=Sunday .. 6=Saturday).
 * Uses formatToParts to avoid the Node 20 h24 quirk in Europe/Madrid.
 */
export function getWeekdayInMadrid(date: Date): number {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Europe/Madrid',
    weekday: 'short',
  }).formatToParts(date);
  const weekday = parts.find((p) => p.type === 'weekday')?.value ?? 'Sun';
  return DAY_NAME_TO_NUMBER[weekday] ?? 0;
}

/**
 * Get YYYY-MM-DD date string in Madrid timezone.
 * Used for inclusive comparison with override date_start / date_end (DATE columns).
 */
export function getDateStringInMadrid(date: Date): string {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Madrid',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(date);
  const year = parts.find((p) => p.type === 'year')?.value ?? '';
  const month = parts.find((p) => p.type === 'month')?.value ?? '';
  const day = parts.find((p) => p.type === 'day')?.value ?? '';
  return `${year}-${month}-${day}`;
}

/**
 * Check if the given date falls on Saturday or Sunday (Spain timezone)
 */
export function isWeekend(date: Date): boolean {
  const wd = getWeekdayInMadrid(date);
  return wd === 0 || wd === 6;
}

// ===== Pricing overrides (dynamic pricing by date block) =====

export type PricingOverrideDirection = 'surcharge' | 'discount';
export type PricingOverrideType = 'multiplier' | 'flat_eur';

/**
 * Reduced shape of a pricing_overrides row for use in this pure module.
 * The DB row is mapped to this shape by the storage layer (see
 * server/storage/pricingOverrides.ts → loadActiveOverridesForDate).
 */
export interface PricingOverrideRule {
  id: string;
  boatId: string | null;
  dateStart: string; // YYYY-MM-DD
  dateEnd: string; // YYYY-MM-DD inclusive
  weekdayFilter: number[] | null; // null = applies every day; values 0=Sun..6=Sat
  direction: PricingOverrideDirection;
  adjustmentType: PricingOverrideType;
  adjustmentValue: number; // always positive; direction defines sign
  priority: number;
  label: string;
  isActive: boolean;
  createdAt: Date;
}

/**
 * Select the single override that applies to a given date+boat from a list.
 * Resolution rules (in order):
 *   1. is_active = true
 *   2. date in [date_start, date_end] (Madrid TZ)
 *   3. weekday_filter null OR contains target weekday
 *   4. boat_id matches OR boat_id IS NULL (global)
 *   5. boat-specific (boat_id NOT NULL) wins over global
 *   6. higher priority wins
 *   7. most recent created_at wins
 */
export function selectApplicableOverride(
  date: Date,
  boatId: string,
  rules: PricingOverrideRule[],
): PricingOverrideRule | null {
  const dateStr = getDateStringInMadrid(date);
  const weekdayNum = getWeekdayInMadrid(date);

  const candidates = rules.filter((r) => {
    if (!r.isActive) return false;
    if (dateStr < r.dateStart || dateStr > r.dateEnd) return false;
    if (r.weekdayFilter && !r.weekdayFilter.includes(weekdayNum)) return false;
    if (r.boatId !== null && r.boatId !== boatId) return false;
    return true;
  });

  if (candidates.length === 0) return null;
  if (candidates.length === 1) return candidates[0];

  candidates.sort((a, b) => {
    const aSpec = a.boatId !== null ? 1 : 0;
    const bSpec = b.boatId !== null ? 1 : 0;
    if (aSpec !== bSpec) return bSpec - aSpec;
    if (a.priority !== b.priority) return b.priority - a.priority;
    return b.createdAt.getTime() - a.createdAt.getTime();
  });

  return candidates[0];
}

/**
 * Apply a single override to a base price.
 * Direction defines sign; multiplier value is the delta (e.g. 0.25 = +25%);
 * flat_eur value is the absolute € delta. Result is rounded and floored at 0.
 */
export function applyOverrideToPrice(price: number, override: PricingOverrideRule): number {
  const sign = override.direction === 'surcharge' ? 1 : -1;
  let result: number;
  if (override.adjustmentType === 'multiplier') {
    result = price * (1 + sign * override.adjustmentValue);
  } else {
    result = price + sign * override.adjustmentValue;
  }
  return Math.max(0, roundToNearestTen(result));
}

/**
 * Whether the "Mejor valor" / "Best value" badge on long-duration rentals
 * (typically 8h) should be promoted on a given date.
 *
 * Business decision (2026-05-21): we only push 8h hard during true low
 * season — April, May, June 1-15, September and October. Once peak demand
 * kicks in (June 16 onwards through August), pushing 8h cannibalises
 * shorter, higher-margin slots that fill anyway. The badge stays hidden
 * for those dates.
 */
export function isBestValueSeasonForLongDuration(date: Date | null | undefined): boolean {
  if (!date) return false;
  const month = date.getMonth() + 1; // 1-12
  const day = date.getDate();
  if (month === 4 || month === 5) return true;          // April, May
  if (month === 6 && day <= 15) return true;            // June 1-15
  if (month === 9 || month === 10) return true;         // September, October
  return false;
}

/**
 * Get the minimum allowed booking duration for a given date.
 * Returns '2h' for Temporada Alta (August) only. Weekends were dropped
 * 2026-05-21 — selling a last-hour slot (e.g. 19-20h) is a +80€ win and
 * the previous blanket weekend block was leaving that revenue on the
 * table. August still keeps the 2h floor because demand is hot enough
 * that 1h slots fragment the day inefficiently.
 */
export function getMinimumDuration(date: Date): Duration {
  const month = date.getMonth() + 1;
  if (month === 8) return '2h';
  return '1h';
}

/**
 * Boat-aware minimum duration. Licence-free boats keep a 1h minimum all
 * season (owner rule 2026-06-24: short slots on the unlicensed fleet sell
 * well and the team would rather not block them in August). Licensed boats
 * follow the date-based minimum from {@link getMinimumDuration}.
 */
export function getMinimumDurationForBoat(boatId: string, date: Date): Duration {
  const boat = BOAT_DATA[boatId];
  if (boat && !boatDataRequiresLicense(boat)) return '1h';
  return getMinimumDuration(date);
}

/**
 * Maximum bookable duration. Licence-free boats are capped at 4h all season
 * (owner rule 2026-09-03, extends the July/August-only cap of 2026-06-24) so
 * the team can fit more short rentals per boat per day. Returns null when no
 * cap applies; licensed boats are never capped.
 */
export function getMaximumDuration(boatId: string, _date: Date): Duration | null {
  const boat = BOAT_DATA[boatId];
  if (!boat) return null;
  if (boatDataRequiresLicense(boat)) return null;
  return '4h';
}

/**
 * Determine the season based on a given date
 * BAJA: April-June, September-October (operational season)
 * MEDIA: July
 * ALTA: August
 */
export function getSeason(date: Date): Season {
  const month = date.getMonth() + 1; // getMonth() returns 0-11, we need 1-12
  
  if (month === 7) {
    return 'MEDIA'; // July
  } else if (month === 8) {
    return 'ALTA'; // August
  } else if (month >= 4 && month <= 6 || month >= 9 && month <= 10) {
    return 'BAJA'; // April-June, September-October
  } else {
    // Outside operational season (November-March)
    throw new Error(`Date ${date.toDateString()} is outside operational season (April-October)`);
  }
}

/**
 * Check if a given date is within operational season (April-October)
 */
export function isOperationalSeason(date: Date): boolean {
  const month = date.getMonth() + 1;
  return month >= SEASON_START_MONTH && month <= SEASON_END_MONTH;
}

/** The next Saturday (never today) on which boats go out: in winter, the first one of the season. */
export function nextSeasonSaturdayISO(from: Date = new Date()): string {
  const d = new Date(from.getFullYear(), from.getMonth(), from.getDate() + 1);
  while (d.getDay() !== 6 || !isOperationalSeason(d)) d.setDate(d.getDate() + 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

/**
 * Parse deposit string to number (e.g., "250€" -> 250)
 */
function parseDeposit(depositStr: string): number {
  return parseInt(depositStr.replace(/[€\s]/g, ''));
}

/**
 * Parse extra price to number (e.g., "10€" -> 10, "2,5€/ud" -> 2.5)
 */
function parseExtraPrice(priceStr: string): number {
  // Handle cases like "2,5€/ud" - just take the number part
  const match = priceStr.match(/(\d+(?:,\d+)?)/);
  if (match) {
    return parseFloat(match[1].replace(',', '.'));
  }
  return 0;
}

/**
 * Whether the +15% weekend surcharge applies on a given date.
 *
 * In August (Temporada Alta) the day of the week is NOT a demand driver
 * — analysis of 2,333 bookings 2020-2025 showed Mon and Sat in August
 * sell within ~10% of each other. Stacking the weekend surcharge on top
 * of the August season pricing pushed weekend-Aug rates well above
 * market. So we skip the surcharge in August entirely.
 *
 * Weekend surcharge still applies in June, July, September and October,
 * where the data clearly shows weekends outsell weekdays.
 */
export function shouldApplyWeekendSurcharge(date: Date): boolean {
  if (!isWeekend(date)) return false;
  const month = date.getMonth() + 1; // 1-12
  if (month === 8) return false;
  return true;
}

/**
 * Calculate the base rental price for a boat on a specific date and duration
 * Alias: priceFor() - same functionality, different name for compatibility
 */
export function calculateBasePrice(boatId: string, date: Date, duration: Duration): number {
  const boat = BOAT_DATA[boatId];
  if (!boat) {
    throw new Error(`Boat with id "${boatId}" not found`);
  }

  const season = getSeason(date);
  const seasonPricing = boat.pricing[season];

  if (!seasonPricing || !seasonPricing.prices[duration]) {
    throw new Error(`Price not found for boat ${boatId}, season ${season}, duration ${duration}`);
  }

  const basePrice = seasonPricing.prices[duration];
  if (!isWeekend(date)) return basePrice;
  // An explicit weekend price wins whenever it is set for this season/duration,
  // even in August where the automatic +15% surcharge is intentionally skipped
  // (e.g. Solar 450 July 4h = 200 weekday / 220 weekend). This lets the owner
  // set deliberate weekend rates on any month, including August.
  const explicitWeekend = seasonPricing.weekendPrices?.[duration];
  if (explicitWeekend != null) return explicitWeekend;
  if (!shouldApplyWeekendSurcharge(date)) return basePrice;
  return roundToNearestTen(basePrice * WEEKEND_SURCHARGE_FACTOR);
}

// ── Coberturas opcionales ────────────────────────────────────────────────────
// Two optional covers sold in step 4, priced OUTSIDE the boat extras catalog.
// The owner edits the prices in the CRM (configuracion_general); the funnel
// reads them through GET /api/coverage-prices and falls back to these numbers.
// The deposit cover has two tiers because the standard deposit differs between
// licence-free boats and boats requiring a navigation licence.

export interface CoveragePrices {
  weatherPrice: number;
  /** SL = sin licencia (licence-free boats). */
  depositPriceSL: number;
  depositAmountSL: number;
  /** CL = con licencia (boats requiring a navigation licence). */
  depositPriceCL: number;
  depositAmountCL: number;
  /**
   * Standard deposit as a display label ("200€", "500€"), read from the CRM
   * fleet. Absent when the CRM is unreachable — show nothing rather than the
   * funnel's static catalog, which still carries deposits production no longer
   * uses and would quote the customer a figure their contract contradicts.
   */
  depositStandardSL?: string;
  depositStandardCL?: string;
}

export const COVERAGE_PRICES_FALLBACK: CoveragePrices = {
  weatherPrice: 10,
  depositPriceSL: 20,
  depositAmountSL: 100,
  depositPriceCL: 30,
  depositAmountCL: 300,
};

/** What the reduced-deposit cover costs, and the deposit it leaves, for a boat. */
export function coverageDepositTier(
  prices: CoveragePrices,
  requiresLicense: boolean
): { price: number; reducedTo: number; standard?: string } {
  // `standard` is the label the CRM reports for the fleet ("200€"), used to
  // show what the customer is comparing against. Optional on purpose: when the
  // CRM is unreachable we say nothing rather than quote the funnel's stale
  // static catalog, which still carries deposits production replaced.
  return requiresLicense
    ? { price: prices.depositPriceCL, reducedTo: prices.depositAmountCL, standard: prices.depositStandardCL }
    : { price: prices.depositPriceSL, reducedTo: prices.depositAmountSL, standard: prices.depositStandardSL };
}

/**
 * Canonical Spanish names for the inquiry `extras` array, sent whatever the
 * visitor's language: /CRM/peticiones matches the coverages by these labels.
 *
 * `weatherDeclined` is not a purchase: it records that the customer was shown
 * the step-5 warning and chose to continue without the weather guarantee, so a
 * later "nobody told me" claim can be answered from the inquiry itself. Wording
 * mirrors clause 7 of the rental terms: without the guarantee a bad forecast is
 * no reason to cancel with refund if the trip can go ahead; if the company
 * suspends, the customer still picks new date, 12-month voucher or refund.
 */
export const COVERAGE_INQUIRY_NAMES = {
  weather: "Garantía de mal tiempo",
  deposit: "Fianza reducida",
  weatherDeclined: "Avisado: sin garantía de mal tiempo (no cancela con devolución por previsión; si suspendemos: fecha, bono o reembolso)",
} as const;

/**
 * Bullet lines for the extras block of the WhatsApp message, formatted as
 * "· <rótulo> (<precio>€)". Only the ES and EN wordings below are produced, so
 * keep them verbatim for anything that reads the message back.
 * (Historical note: this used to name client/src/lib/parse-peticion.ts as the
 * consumer; that file no longer exists.)
 *
 * Never word the weather cover as "seguro" / "insurance" in any language: it is
 * a commercial guarantee, not an insurance product.
 */
export function buildCoverageLines(
  isSpanish: boolean,
  selected: { weatherPrice?: number; depositPrice?: number }
): string[] {
  const lines: string[] = [];
  if (selected.weatherPrice != null) {
    lines.push(
      `· ${isSpanish ? "Garantía de mal tiempo" : "Weather guarantee"} (${selected.weatherPrice}€)`
    );
  }
  if (selected.depositPrice != null) {
    lines.push(`· ${isSpanish ? "Fianza reducida" : "Reduced deposit"} (${selected.depositPrice}€)`);
  }
  return lines;
}

/**
 * Calculate total price for extras, with optional pack support.
 * When a pack is selected, its price is added and individual extras
 * that are already included in the pack are NOT double-counted.
 */
export function calculateExtrasPrice(
  boatId: string,
  selectedExtras: string[],
  selectedPacks: string[] = []
): number {
  const boat = BOAT_DATA[boatId];
  if (!boat) {
    throw new Error(`Boat with id "${boatId}" not found`);
  }

  let total = 0;

  // Collect all extras already covered by selected packs
  const extrasInPacks = new Set<string>();
  for (const packId of selectedPacks) {
    const pack = EXTRA_PACKS.find(p => p.id === packId);
    if (pack) {
      total += pack.price;
      pack.extras.forEach(e => extrasInPacks.add(e));
    }
  }

  // Add individual extras that are NOT covered by any pack
  selectedExtras.forEach(extraName => {
    if (extrasInPacks.has(extraName)) return; // skip, already in a pack
    const extra = boat.extras.find(e => e.name === extraName);
    if (extra) {
      total += parseExtraPrice(extra.price);
    }
  });

  return total;
}

/**
 * Calculate savings for a given pack (originalPrice - price)
 */
export function calculatePackSavings(packId: string): number {
  const pack = EXTRA_PACKS.find(p => p.id === packId);
  if (!pack) return 0;
  return pack.originalPrice - pack.price;
}

/**
 * Get the deposit amount for a boat
 */
export function getDepositAmount(boatId: string): number {
  const boat = BOAT_DATA[boatId];
  if (!boat) {
    throw new Error(`Boat with id "${boatId}" not found`);
  }

  return parseDeposit(boat.specifications.deposit);
}

/**
 * Standard deposit range for a boat tier, e.g. "200-300€" / "500€". Read from
 * the catalog so the guarantees page never drifts from the boats. La excursión
 * con patrón queda fuera del rango sin licencia: no es un alquiler y su fianza la
 * fija el CRM aparte (200 €, como el resto de la flota sin licencia).
 */
export function catalogDepositRange(requiresLicense: boolean): string {
  const amounts = Object.values(BOAT_DATA)
    .filter(b => !isCaptainedBoat(b.id) && boatDataRequiresLicense(b) === requiresLicense)
    .map(b => getDepositAmount(b.id));
  if (amounts.length === 0) return "";
  const min = Math.min(...amounts);
  const max = Math.max(...amounts);
  return min === max ? `${min}€` : `${min}-${max}€`;
}

/**
 * Calculate complete pricing breakdown for a booking
 */
export interface AppliedOverrideInfo {
  id: string;
  label: string;
  direction: PricingOverrideDirection;
  adjustmentType: PricingOverrideType;
  adjustmentValue: number;
}

export interface PricingBreakdown {
  boatId: string;
  boatName: string;
  date: string;
  duration: Duration;
  season: Season;
  weekendSurcharge: boolean;
  basePrice: number;
  basePriceBeforeOverride?: number; // present when an override is applied
  appliedOverride?: AppliedOverrideInfo;
  selectedExtras: string[];
  selectedPacks: string[];
  extrasPrice: number;
  deposit: number;
  subtotal: number; // basePrice (post-override) + extrasPrice
  total: number; // subtotal + deposit
}

export function calculatePricingBreakdown(
  boatId: string,
  date: Date,
  duration: Duration,
  selectedExtras: string[] = [],
  selectedPacks: string[] = [],
  overrides: PricingOverrideRule[] = []
): PricingBreakdown {
  const boat = BOAT_DATA[boatId];
  if (!boat) {
    throw new Error(`Boat with id "${boatId}" not found`);
  }

  const season = getSeason(date);
  const basePriceBeforeOverride = calculateBasePrice(boatId, date, duration);

  const applicableOverride = selectApplicableOverride(date, boatId, overrides);
  const basePrice = applicableOverride
    ? applyOverrideToPrice(basePriceBeforeOverride, applicableOverride)
    : basePriceBeforeOverride;

  const extrasPrice = calculateExtrasPrice(boatId, selectedExtras, selectedPacks);
  const deposit = getDepositAmount(boatId);
  const subtotal = basePrice + extrasPrice;
  const total = subtotal + deposit;

  const breakdown: PricingBreakdown = {
    boatId,
    boatName: boat.name,
    date: date.toISOString().split('T')[0], // YYYY-MM-DD format
    duration,
    season,
    weekendSurcharge: shouldApplyWeekendSurcharge(date),
    basePrice,
    selectedExtras,
    selectedPacks,
    extrasPrice,
    deposit,
    subtotal,
    total,
  };

  if (applicableOverride) {
    breakdown.basePriceBeforeOverride = basePriceBeforeOverride;
    breakdown.appliedOverride = {
      id: applicableOverride.id,
      label: applicableOverride.label,
      direction: applicableOverride.direction,
      adjustmentType: applicableOverride.adjustmentType,
      adjustmentValue: applicableOverride.adjustmentValue,
    };
  }

  return breakdown;
}

export interface MultiBoatBreakdown {
  boatIds: string[];
  boats: PricingBreakdown[];
  date: string;
  duration: Duration;
  basePrice: number; // sum across boats, post-override
  extrasPrice: number; // sum across boats
  deposit: number; // sum across boats
  subtotal: number; // basePrice + extrasPrice
  total: number; // subtotal + deposit
  hasAnyOverride: boolean;
}

/**
 * Multi-boat pricing breakdown for group bookings (2 boats today).
 * Calls calculatePricingBreakdown per boat and aggregates totals.
 * Extras/packs apply to the primary boat only — the secondary boat is bare hire.
 * If you need extras on both, call this with the same extras explicitly per boat.
 */
export function calculateMultiBoatBreakdown(
  boatIds: string[],
  date: Date,
  duration: Duration,
  selectedExtras: string[] = [],
  selectedPacks: string[] = [],
  overrides: PricingOverrideRule[] = []
): MultiBoatBreakdown {
  if (boatIds.length === 0) {
    throw new Error("calculateMultiBoatBreakdown requires at least one boatId");
  }
  const boats = boatIds.map((boatId, idx) =>
    // Extras land on the primary boat only.
    calculatePricingBreakdown(
      boatId,
      date,
      duration,
      idx === 0 ? selectedExtras : [],
      idx === 0 ? selectedPacks : [],
      overrides,
    ),
  );
  const basePrice = boats.reduce((sum, b) => sum + b.basePrice, 0);
  const extrasPrice = boats.reduce((sum, b) => sum + b.extrasPrice, 0);
  const deposit = boats.reduce((sum, b) => sum + b.deposit, 0);
  const subtotal = basePrice + extrasPrice;
  const total = subtotal + deposit;
  return {
    boatIds,
    boats,
    date: boats[0].date,
    duration,
    basePrice,
    extrasPrice,
    deposit,
    subtotal,
    total,
    hasAnyOverride: boats.some(b => !!b.appliedOverride),
  };
}

/**
 * Get available durations for a boat (without date filtering)
 */
export function getAvailableDurations(boatId: string): Duration[] {
  const boat = BOAT_DATA[boatId];
  if (!boat) {
    throw new Error(`Boat with id "${boatId}" not found`);
  }

  // Get durations from BAJA season as reference (all boats should have same duration options)
  return Object.keys(boat.pricing.BAJA.prices) as Duration[];
}

/**
 * Duration option with availability info for UI rendering
 */
export interface DurationOption {
  duration: Duration;
  available: boolean;
  /** Reason string key when not available (e.g., 'peakSeasonMinimum' or 'weekendMinimum') */
  restrictionReason?: 'peakSeasonMinimum' | 'weekendMinimum';
  /** The minimum duration that applies */
  minimumRequired?: Duration;
}

/** Parse duration string to hours (e.g., '2h' -> 2) */
function durationToHours(d: Duration): number {
  return parseInt(d);
}

/**
 * Get available durations for a boat on a specific date, with restriction info.
 * Combines per-boat duration catalog with date-based minimum duration rules.
 *
 * Business rules (from getMinimumDuration):
 * - August (Temporada Alta): minimum 2h
 * - Weekends (Sat/Sun): minimum 2h
 * - All other dates: minimum 1h
 */
export function getAvailableDurationsForDate(boatId: string, date: Date): DurationOption[] {
  const boat = BOAT_DATA[boatId];
  if (!boat) {
    throw new Error(`Boat with id "${boatId}" not found`);
  }

  const season = getSeason(date);
  // Hide durations above the cap (licence-free boats, 4h all season).
  const maxDuration = getMaximumDuration(boatId, date);
  const maxHours = maxDuration ? durationToHours(maxDuration) : Infinity;
  const boatDurations = (Object.keys(boat.pricing[season].prices) as Duration[])
    .filter((d) => durationToHours(d) <= maxHours);
  const minDuration = getMinimumDurationForBoat(boatId, date);
  const minHours = durationToHours(minDuration);

  const month = date.getMonth() + 1;

  return boatDurations.map((d) => {
    const hours = durationToHours(d);
    if (hours < minHours) {
      return {
        duration: d,
        available: false,
        restrictionReason: month === 8 ? 'peakSeasonMinimum' : 'weekendMinimum',
        minimumRequired: minDuration,
      };
    }
    return { duration: d, available: true };
  });
}

/**
 * Get all boat IDs
 */
export function getAllBoatIds(): string[] {
  return Object.keys(BOAT_DATA);
}

/**
 * Filter a prices record to only entries offered (price > 0).
 * Admins can set a duration's price to 0 to hide it from public pages.
 */
export function filterActivePrices(
  prices: Record<string, number | null | undefined> | null | undefined,
): Record<string, number> {
  if (!prices) return {};
  const out: Record<string, number> = {};
  for (const [k, v] of Object.entries(prices)) {
    if (typeof v === 'number' && v > 0) out[k] = v;
  }
  return out;
}

/**
 * Minimum offered price across durations, ignoring 0 / null entries.
 * Returns null when no active price is configured.
 */
export function getMinActivePrice(
  prices: Record<string, number | null | undefined> | null | undefined,
): number | null {
  const active = Object.values(filterActivePrices(prices));
  return active.length ? Math.min(...active) : null;
}

/**
 * Cheapest active (>0) price across ALL seasons and ALL durations of a boat.
 * This is the catalog floor — used to render the public-facing "desde X€"
 * figure on boat cards and pickers, regardless of the date the user has
 * selected or any per-date override the admin applied. Returns null when
 * the boat has no active pricing at all.
 */
export function getBoatCatalogMinPrice(
  pricing: Record<string, { prices?: Record<string, number | null | undefined> | null } | null | undefined> | null | undefined,
): number | null {
  if (!pricing) return null;
  let min: number | null = null;
  for (const season of Object.values(pricing)) {
    const seasonMin = getMinActivePrice(season?.prices);
    if (seasonMin !== null && (min === null || seasonMin < min)) {
      min = seasonMin;
    }
  }
  return min;
}

/**
 * Highest active (>0) price across ALL seasons and ALL durations of the given
 * boats: the ceiling of the public "from X to Y EUR" range. Pass the segment you
 * are describing (publicly listed fleet, licensed boats, captained excursion) so
 * the figure is derived from boat pricing and never hand-typed. Returns null when
 * no boat has an active price.
 */
export function priceCeilingAcrossBoats(
  boats: Array<{ pricing?: unknown } | undefined | null>,
): number | null {
  let max: number | null = null;
  for (const b of boats) {
    const pricing = b?.pricing as Record<string, { prices?: Record<string, number | null | undefined> | null } | null | undefined> | null | undefined;
    if (!pricing) continue;
    for (const season of Object.values(pricing)) {
      for (const v of Object.values(filterActivePrices(season?.prices))) {
        if (max === null || v > max) max = v;
      }
    }
  }
  return max;
}

/**
 * Cheapest active (>0) price for a specific duration across a set of boats.
 * Used by public pages to render "desde X€" figures derived from live admin data.
 */
export function minPriceAcrossBoats(
  boats: Array<{ pricing?: unknown } | undefined | null>,
  duration: string,
  season: Season,
): number | null {
  let min = Infinity;
  for (const b of boats) {
    const pricing = b?.pricing as Record<Season, { prices?: Record<string, number | null | undefined> }> | null | undefined;
    const p = pricing?.[season]?.prices?.[duration];
    if (typeof p === 'number' && p > 0 && p < min) min = p;
  }
  return Number.isFinite(min) ? min : null;
}

/**
 * Format price for display (e.g., 150 -> "150€")
 */
export function formatPrice(amount: number): string {
  return `${amount}€`;
}

/**
 * Calculate the base rental price for a boat on a specific date and duration
 * Alias for calculateBasePrice() to match original contract
 */
export function priceFor(boatId: string, date: Date, duration: Duration): number {
  return calculateBasePrice(boatId, date, duration);
}

/**
 * Apply a membership discount to a base price.
 * Returns the discounted price, rounded to the nearest euro.
 */
export function applyMembershipDiscount(basePrice: number, discountPercent: number): number {
  return Math.round(basePrice * (1 - discountPercent / 100));
}

/**
 * Validate if a duration is supported
 */
export function isValidDuration(duration: string): duration is Duration {
  const validDurations: Duration[] = ['1h', '2h', '3h', '4h', '6h', '8h'];
  return validDurations.includes(duration as Duration);
}

/**
 * Get season display name in Spanish
 */
export function getSeasonDisplayName(season: Season): string {
  const seasonNames = {
    'BAJA': 'Temporada Baja',
    'MEDIA': 'Temporada Media',
    'ALTA': 'Temporada Alta'
  };
  return seasonNames[season];
}

// ===== DYNAMIC PRICING ENGINE =====

/** Configuration for demand-responsive price adjustments */
export interface DynamicPricingConfig {
  /** Occupancy rate (0-1) above which prices start increasing */
  highDemandThreshold: number;
  /** Occupancy rate (0-1) below which prices start decreasing */
  lowDemandThreshold: number;
  /** Maximum price increase factor (e.g., 0.25 = +25%) */
  maxSurcharge: number;
  /** Maximum price decrease factor (e.g., 0.25 = -25%) */
  maxDiscount: number;
}

export const DEFAULT_DYNAMIC_PRICING_CONFIG: DynamicPricingConfig = {
  highDemandThreshold: 0.75,
  lowDemandThreshold: 0.30,
  maxSurcharge: 0.25,
  maxDiscount: 0.25,
};

/** Reason why a dynamic price adjustment was applied */
export type DynamicPricingReason = 'high_demand' | 'low_demand' | 'normal';

/** Result of a dynamic pricing calculation */
export interface DynamicPricingResult {
  /** The original base price before dynamic adjustment */
  basePrice: number;
  /** The final price after dynamic adjustment */
  adjustedPrice: number;
  /** Multiplicative factor applied (e.g., 1.15 means +15%) */
  adjustmentFactor: number;
  /** The occupancy rate used for this calculation */
  occupancyRate: number;
  /** Why the adjustment was applied */
  reason: DynamicPricingReason;
}

/**
 * Calculate a demand-responsive price on top of the static base price.
 *
 * Pure function: takes occupancyRate as input, does NOT query the database.
 *
 * Adjustment logic (linear interpolation):
 * - occupancyRate >= highDemandThreshold:
 *     surcharge grows linearly from 0% at threshold to maxSurcharge at 100%
 * - occupancyRate <= lowDemandThreshold:
 *     discount grows linearly from 0% at threshold to maxDiscount at 0%
 * - Between thresholds: no adjustment (base price)
 */
export function calculateDynamicPrice(
  boatId: string,
  date: Date,
  duration: Duration,
  occupancyRate: number,
  config: DynamicPricingConfig = DEFAULT_DYNAMIC_PRICING_CONFIG,
): DynamicPricingResult {
  // Clamp occupancy to valid range
  const clampedOccupancy = Math.max(0, Math.min(1, occupancyRate));

  const basePrice = calculateBasePrice(boatId, date, duration);

  let adjustmentFactor = 1;
  let reason: DynamicPricingReason = 'normal';

  if (clampedOccupancy >= config.highDemandThreshold) {
    // Linear interpolation: 0% surcharge at threshold, maxSurcharge at 100%
    const range = 1 - config.highDemandThreshold;
    const progress = range > 0
      ? (clampedOccupancy - config.highDemandThreshold) / range
      : 1;
    adjustmentFactor = 1 + config.maxSurcharge * progress;
    reason = 'high_demand';
  } else if (clampedOccupancy <= config.lowDemandThreshold) {
    // Linear interpolation: 0% discount at threshold, maxDiscount at 0%
    const range = config.lowDemandThreshold;
    const progress = range > 0
      ? (config.lowDemandThreshold - clampedOccupancy) / range
      : 1;
    adjustmentFactor = 1 - config.maxDiscount * progress;
    reason = 'low_demand';
  }

  const adjustedPrice = Math.round(basePrice * adjustmentFactor);

  return {
    basePrice,
    adjustedPrice,
    adjustmentFactor,
    occupancyRate: clampedOccupancy,
    reason,
  };
}