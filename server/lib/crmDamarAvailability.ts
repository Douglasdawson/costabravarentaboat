import { logger } from "./logger";
import { OPERATING_START_HOUR, OPERATING_END_HOUR, SEASON_START_MONTH, SEASON_END_MONTH } from "@shared/constants";

// The public calendar also blocks on REAL CRM reservations (and maintenance blocks), not just
// this app's own `bookings` table, which rarely has rows: the live flow only POSTs to
// /api/booking-inquiries and staff closes the deal inside the CRM.
//
// Source: NauticFlow's public booking API, the live CRM. Until 2026-12-26 this read
// CRMDAMAR_DATABASE_URL, a Neon copy frozen on 2026-11-13: every rental created after that
// would have shown as free. The API gives free departures, never customer data.

const NAUTICFLOW_API = "https://nauticflow.app/api/public";

export interface CrmBusyInterval {
  start: Date;
  end: Date;
}

const TTL_MS = 90 * 1000;
// Month views need one call per partly booked day and the API allows 300 per 15 min and IP.
const MONTH_DETAIL_TTL_MS = 15 * 60 * 1000;
// Below the 30 s at which the server gives up on a request.
const DEADLINE_MS = 12_000;
const cache = new Map<string, { at: number; data: unknown }>();
const inFlight = new Map<string, Promise<unknown>>();

/** Tests only. */
export function clearCrmAvailabilityCache(): void {
  cache.clear();
  inFlight.clear();
}

/** GET with cache. If the CRM fails, the last known answer beats showing everything free. */
async function crmGet<T>(path: string, ttlMs: number): Promise<T> {
  const hit = cache.get(path);
  if (hit && Date.now() - hit.at < ttlMs) return hit.data as T;
  const pending = inFlight.get(path);
  if (pending) return pending as Promise<T>;
  const request = (async () => {
    try {
      const res = await fetch(`${NAUTICFLOW_API}${path}`, { signal: AbortSignal.timeout(8_000) });
      if (!res.ok) throw new Error(`NauticFlow ${res.status} on ${path}`);
      const data: unknown = await res.json();
      if (cache.size > 2000) cache.clear();
      cache.set(path, { at: Date.now(), data });
      return data;
    } catch (error) {
      if (!hit) throw error;
      logger.warn("[crm] availability: serving the last known answer", {
        path,
        ageMs: Date.now() - hit.at,
        error: error instanceof Error ? error.message : String(error),
      });
      return hit.data;
    } finally {
      inFlight.delete(path);
    }
  })();
  inFlight.set(path, request);
  return request as Promise<T>;
}

// Wall-clock (Europe/Madrid) hour/minute -> epoch ms, DST-correct. Ported from
// crmdamar's server/push-reminders.ts (madridWallToEpochMs) — same problem
// (rentals_real stores local Madrid time, the server may run in UTC).
function madridWallToEpochMs(y: number, mo: number, d: number, h: number, mi: number): number {
  const asUTC = Date.UTC(y, mo - 1, d, h, mi);
  const p = Object.fromEntries(
    new Intl.DateTimeFormat("en-US", {
      timeZone: "Europe/Madrid", hourCycle: "h23",
      year: "numeric", month: "2-digit", day: "2-digit",
      hour: "2-digit", minute: "2-digit", second: "2-digit",
    }).formatToParts(new Date(asUTC)).map((x) => [x.type, x.value]),
  ) as Record<string, string>;
  const madridAsUTC = Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour, +p.minute, +p.second);
  return asUTC - (madridAsUTC - asUTC);
}

function parseHm(raw: string | null): { h: number; m: number } | null {
  const match = String(raw || "").match(/^(\d{1,2}):(\d{2})/);
  if (!match) return null;
  return { h: Number(match[1]), m: Number(match[2]) };
}

const toHm = (min: number) => `${String(Math.floor(min / 60)).padStart(2, "0")}:${String(min % 60).padStart(2, "0")}`;
const toMin = (hm: string) => {
  const p = parseHm(hm);
  return p ? p.h * 60 + p.m : NaN;
};

/** Every calendar day (YYYY-MM-DD) between two dates built with local-time setters, inclusive. */
function daysBetween(start: Date, end: Date): string[] {
  const days: string[] = [];
  for (const d = new Date(start.getFullYear(), start.getMonth(), start.getDate()); d <= end; d.setDate(d.getDate() + 1)) {
    days.push(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`);
  }
  return days;
}

/**
 * Busy stretches (minutes of the day) from the free departures by duration. A half hour is free
 * when some departure covers it. A gap too short for the shortest rental counts as busy: it
 * cannot be sold. Stretches that touch the CRM's opening or closing reach ours, which is wider.
 */
export function busyFromFreeDepartures(
  departures: Record<string, string[]>,
  open: string,
  close: string,
): Array<{ from: number; to: number }> {
  const openMin = toMin(open);
  const closeMin = toMin(close);
  const windows = Object.entries(departures).flatMap(([dur, starts]) =>
    starts.map((s) => ({ from: toMin(s), to: toMin(s) + Number(dur) })),
  );
  const out: Array<{ from: number; to: number }> = [];
  for (let m = openMin; m < closeMin; m += 30) {
    if (windows.some((w) => m >= w.from && m + 30 <= w.to)) continue;
    const from = m === openMin ? OPERATING_START_HOUR * 60 : m;
    const to = m + 30 >= closeMin ? OPERATING_END_HOUR * 60 : m + 30;
    const last = out[out.length - 1];
    if (last && last.to === from) last.to = to;
    else out.push({ from, to });
  }
  return out;
}

/**
 * Keeps only the stretches covered by at least `units` overlapping intervals.
 *
 * With units=1 (the default) every interval counts: the names are aliases of one hull, so
 * one booking means the boat is out. With units=2 ("Solar 450" = two interchangeable
 * hulls) a single booking leaves one free, and the product is only sold out while BOTH are
 * busy — returning the plain union there would show "busy" with a boat still available and
 * cost real bookings.
 *
 * Sweep line over the endpoints. Ties resolve ends before starts (`-1` sorts first), so
 * back-to-back bookings (10-14 and 14-18) never count as an overlap at 14:00.
 */
export function intervalsCoveredAtLeast(intervals: CrmBusyInterval[], units: number): CrmBusyInterval[] {
  if (units <= 1) return intervals;
  const events: Array<[number, number]> = [];
  for (const i of intervals) {
    events.push([i.start.getTime(), 1]);
    events.push([i.end.getTime(), -1]);
  }
  events.sort((a, b) => a[0] - b[0] || a[1] - b[1]);

  const out: CrmBusyInterval[] = [];
  let depth = 0;
  let openedAt: number | null = null;
  for (const [t, delta] of events) {
    const before = depth;
    depth += delta;
    if (before < units && depth >= units) openedAt = t;
    else if (before >= units && depth < units && openedAt !== null) {
      if (t > openedAt) out.push({ start: new Date(openedAt), end: new Date(t) });
      openedAt = null;
    }
  }
  return out;
}

interface Catalog { motor: { horaInicio: string; horaFin: string }; barcos: Array<{ id: number; nombre: string }> }
interface MonthCalendar { dias: Record<string, { barcos: Record<string, { estado: "libre" | "parcial" | "lleno" | "cerrado" }> }> }
interface DayDepartures { huecos: Record<string, string[]> }

/**
 * Busy Madrid-local intervals for the given CRM boat names, on the days from rangeStart to rangeEnd.
 * `units` = how many interchangeable hulls the names stand for (see intervalsCoveredAtLeast).
 * Throws if the CRM cannot be read: use it where "unknown" must not read as "free".
 */
export async function fetchCrmBusyIntervals(
  crmBoatNames: string[],
  rangeStart: Date,
  rangeEnd: Date,
  units = 1,
): Promise<CrmBusyInterval[]> {
  if (crmBoatNames.length === 0) return [];
  // The CRM only answers from today to a year ahead, and nothing is sold off season.
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Madrid" }).format(new Date());
  const limit = new Date(Date.now() + 366 * 24 * 3600e3).toISOString().slice(0, 10);
  const days = daysBetween(rangeStart, rangeEnd).filter((d) => {
    const month = Number(d.slice(5, 7));
    return d >= today && d <= limit && month >= SEASON_START_MONTH && month <= SEASON_END_MONTH;
  });
  if (days.length === 0) return [];

  const startedAt = Date.now();
  const catalog = await crmGet<Catalog>("/catalogo", 60 * 60 * 1000);
  const boats = catalog.barcos.filter((b) => crmBoatNames.includes(b.nombre));
  // A renamed boat would otherwise read as "everything free", silently.
  if (boats.length === 0) throw new Error(`No CRM boat named ${crmBoatNames.join(", ")}`);

  const { horaInicio, horaFin } = catalog.motor;
  const months = [...new Set(days.map((d) => d.slice(0, 7)))];
  const calendars = new Map(
    await Promise.all(months.map(async (m) => [m, await crmGet<MonthCalendar>(`/calendario?mes=${m}`, TTL_MS)] as const)),
  );

  const intervals: CrmBusyInterval[] = [];
  const partial: Array<{ day: string; boatId: number }> = [];
  const add = (day: string, from: number, to: number) => {
    const [y, mo, d] = day.split("-").map(Number);
    const at = (min: number) => {
      const hm = parseHm(toHm(min))!;
      return new Date(madridWallToEpochMs(y, mo, d, hm.h, hm.m));
    };
    intervals.push({ start: at(from), end: at(to) });
  };
  for (const day of days) {
    for (const boat of boats) {
      const state = calendars.get(day.slice(0, 7))?.dias[day]?.barcos[boat.id]?.estado;
      if (state === "libre") continue;
      if (state === "parcial") partial.push({ day, boatId: boat.id });
      else add(day, OPERATING_START_HOUR * 60, OPERATING_END_HOUR * 60); // full, closed or not on sale
    }
  }

  const singleDay = days.length === 1;
  const detailTtl = singleDay ? TTL_MS : MONTH_DETAIL_TTL_MS;
  for (let i = 0; i < partial.length; i += 6) {
    if (Date.now() - startedAt > DEADLINE_MS) {
      if (singleDay) throw new Error("NauticFlow took too long");
      logger.warn("[crm] availability: month left without some partial days", { pending: partial.length - i });
      break;
    }
    await Promise.all(
      partial.slice(i, i + 6).map(async ({ day, boatId }) => {
        try {
          const { huecos } = await crmGet<DayDepartures>(`/disponibilidad?barco=${boatId}&fecha=${day}`, detailTtl);
          for (const b of busyFromFreeDepartures(huecos, horaInicio, horaFin)) add(day, b.from, b.to);
        } catch (error) {
          // In a month view, losing one day's detail must not wipe the full days. The day view asks again.
          if (singleDay) throw error;
          logger.warn("[crm] availability: no detail for a partial day", { day, boatId });
        }
      }),
    );
  }
  return intervalsCoveredAtLeast(intervals, units);
}

/** Same, for the public calendar: if the CRM is down it keeps working off this app's own bookings. */
export async function getCrmDamarBusyIntervals(
  crmBoatNames: string[],
  rangeStart: Date,
  rangeEnd: Date,
  units = 1,
): Promise<CrmBusyInterval[]> {
  try {
    return await fetchCrmBusyIntervals(crmBoatNames, rangeStart, rangeEnd, units);
  } catch (error) {
    logger.warn("[crm] availability query error", { error: error instanceof Error ? error.message : String(error) });
    return [];
  }
}

// Public boat catalog id -> CRM `barcos.nombre` value(s) that count as busy for that page.
//
// ⚠️ These names MUST come from the CRM's PRODUCTION catalog. The first version of
// this map was filled in against the CRM's DEV database, whose boats have different names
// ("Remus Damar" vs "Remus 450", "Pacific Craft 625" vs "Pacific Craft 625 Open"…). Five of
// eight entries matched nothing in production, and a name that matches nothing makes the
// query return zero rows — which this calendar reads as "everything free". It failed
// silently for months: the Remus page showed 15 free days with 12 bookings in the CRM.
// To re-check: https://nauticflow.app/api/public/catalogo
//
// A slug maps to SEVERAL names in two very different cases, so mind which one you have:
//   · Aliases of ONE hull (a rename, or a service sold on another boat) → busy if ANY is
//     busy. That's the default, and it's what `sharedBoatIds` does for pacific/excursión.
//   · SEVERAL interchangeable hulls sold as one product (see CRM_FLEET_UNITS) → busy only
//     when ALL of them are.
export const CRM_BOAT_NAMES_BY_PUBLIC_ID: Record<string, string[]> = {
  "astec-480": ["Astec 480"],
  "mingolla-brava-19": ["Mingolla Brava"],
  "trimarchi-57s": ["Trimarchi 57S"],
  // The Pacific Craft hull is sold under three CRM names: the boat itself, the private
  // excursion and the Blanes-fireworks trip (all share casco_id in the CRM, 17 jul 2026).
  // "Fuegos Blanes" has no public page here, but a fireworks booking still takes the hull,
  // so it must block the Pacific and excursion pages — hence it rides on this entry.
  // (excursion-privada also pulls the Pacific via sharedBoatIds in bookings.ts.)
  "pacific-craft-625": ["Pacific Craft 625 Open", "Fuegos Blanes"],
  "excursion-privada": ["Excursión Privada"],
  "remus-450": ["Remus 450"],
  "remus-450-ii": ["REMUS (2) 450"],
  // Two real hulls sold as one product: whichever is free goes out (owner, 17 jul 2026).
  // Needs CRM_FLEET_UNITS below, or the page would show "busy" with a solar still free.
  "solar-450": ["Solar Mercury", "Solar Yamaha"],
  // jetski-circuito / jetski-excursion-monitor: no CRM boat — the owner books them outside
  // the CRM (17 jul 2026), so there's nothing to read. Their calendar stays always-free.
};

// How many INTERCHANGEABLE hulls sit behind a public slug. Default 1 (the names above are
// aliases of the same hull). With >1 the slug is only busy once ALL of them are.
export const CRM_FLEET_UNITS: Record<string, number> = {
  "solar-450": 2,
};
