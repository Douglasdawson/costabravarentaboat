import type { Express, Request, Response, NextFunction } from "express";
import rateLimit from "express-rate-limit";
import { and, desc, eq, sql } from "drizzle-orm";
import { z } from "zod";
import { db } from "../db";
import { storage } from "../storage";
import { logger } from "../lib/logger";
import { apiKeyMatches } from "../lib/apiKey";
import { CRM_BOAT_NAMES_BY_PUBLIC_ID } from "../lib/crmDamarAvailability";
import { getAccountRentals, type AccountRental } from "../lib/siteAccountRentals";
import { calculateDiscountAmount, validatePromoCode } from "../lib/discountValidation";
import { sendInquiryAdminNotification } from "../services/emailService";
import { getMadridDateTime } from "./availability";
import { whatsappInquiries } from "@shared/schema";
import { BOAT_DATA, isCaptainedBoat } from "@shared/boatData";
import { BOAT_NOT_BOOKABLE_MESSAGE, isBookableOn } from "@shared/publicFleet";
import { OPERATING_END_HOUR, OPERATING_START_HOUR, formatPersonName } from "@shared/constants";
import {
  calculatePricingBreakdown,
  getMaximumDuration,
  getMinimumDurationForBoat,
  getSeason,
  isOperationalSeason,
  type PricingOverrideRule,
} from "@shared/pricing";

/**
 * Server-to-server bridge for `/cuenta` of the sister school: its signed-in
 * users see the free days of the fleet and send booking REQUESTS from there. This app stays the
 * owner of everything: calendar, prices, requests and their status. Nothing is copied to the school.
 *
 * Auth: `x-api-key` = CRM_API_KEY, the secret both servers already share for /api/crm/alumni-code.
 * The school only sends emails it has verified; `peticiones` relies on that.
 *
 * A request is an inquiry like any other from the web: it does not block the boat nor charge.
 */
export const SCHOOL_ACCOUNT_PATH = "/api/crm/cuenta";
const SOURCE = "cuenta-escuela";
type Duration = Parameters<typeof calculatePricingBreakdown>[2];

const limiter = rateLimit({
  windowMs: 60 * 1000,
  max: 300, // every call comes from the school's single server IP
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: "Demasiadas peticiones. Intenta de nuevo en un minuto." },
});

/** Lets the school skip the per-IP general limiter (100 / 15 min): all its users share one IP. */
export function isSchoolAccountCall(req: Request): boolean {
  return req.originalUrl.startsWith(`${SCHOOL_ACCOUNT_PATH}/`) && apiKeyMatches(req.headers["x-api-key"], process.env.CRM_API_KEY);
}

function requireKey(req: Request, res: Response, next: NextFunction) {
  res.set("Cache-Control", "no-store");
  if (!apiKeyMatches(req.headers["x-api-key"], process.env.CRM_API_KEY)) return res.status(401).json({ message: "No autorizado" });
  next();
}

/** Boats this bridge offers: licensed ones and the captained excursion. Jet skis have no calendar in the CRM. */
const isOffered = (b: { id: string; requiresLicense: boolean; isActive: boolean }) =>
  b.isActive && !!BOAT_DATA[b.id] && (b.requiresLicense || isCaptainedBoat(b.id));

/** Turnaround between two rentals of the same boat (hours): clean, refuel, hand over. Set by Ivan, 26-dic-2026. */
const MARGIN = 0.5;

/** Half-hour departures of one day with the longest rental (whole hours) that is back MARGIN before the next one, or by closing. */
export function freeDepartures(busy: { start: number; end: number }[], minHours: number): { hora: string; max: number }[] {
  const out: { hora: string; max: number }[] = [];
  for (let h = OPERATING_START_HOUR; h < OPERATING_END_HOUR; h += 0.5) {
    if (busy.some((b) => h > b.start - MARGIN && h < b.end + MARGIN)) continue;
    const end = Math.min(OPERATING_END_HOUR, ...busy.filter((b) => b.start > h).map((b) => b.start - MARGIN));
    const max = Math.min(8, Math.floor(end - h));
    if (max >= minHours) out.push({ hora: `${String(Math.floor(h)).padStart(2, "0")}:${h % 1 ? "30" : "00"}`, max });
  }
  return out;
}

const noon = (date: string) => new Date(`${date}T12:00:00Z`);

/** Durations on sale that day and their price in EUR. */
export function dayPrices(boatId: string, date: string, overrides: PricingOverrideRule[] = []): Record<string, number> {
  const day = noon(date);
  const min = parseInt(getMinimumDurationForBoat(boatId, day));
  const cap = isCaptainedBoat(boatId) ? null : getMaximumDuration(boatId, day);
  const max = cap ? parseInt(cap) : 8;
  const out: Record<string, number> = {};
  for (const d of Object.keys(BOAT_DATA[boatId]?.pricing[getSeason(day)]?.prices ?? {}) as Duration[]) {
    const h = parseInt(d);
    if (h < min || h > max || !BOAT_DATA[boatId].pricing[getSeason(day)]!.prices[d]) continue;
    out[h] = calculatePricingBreakdown(boatId, day, d, [], [], overrides).basePrice;
  }
  return out;
}

/** `alquileres`: rented stretches in decimal hours, without MARGIN, so the account can draw rental and turnaround apart. Times only, nothing about who. */
type Day = { alquileres: { de: number; a: number }[]; salidas: { hora: string; max: number }[]; precios: Record<string, number> };

/** Days of the month that can be requested (from tomorrow, Madrid). Full days come with no departures. */
async function monthDays(boat: { id: string; requiresLicense: boolean; isActive: boolean }, month: string): Promise<Record<string, Day>> {
  const [year, m] = month.split("-").map(Number);
  const last = new Date(Date.UTC(year, m, 0)).getUTCDate();
  if (!isOperationalSeason(noon(`${month}-15`))) return {};
  const [bookings, overrides] = await Promise.all([
    storage.getMonthlyBookings(boat.id, year, m),
    storage.loadActiveOverridesForRange(`${month}-01`, `${month}-${last}`, boat.id),
  ]);
  const busy = new Map<string, { start: number; end: number }[]>();
  for (const b of bookings) {
    const s = getMadridDateTime(new Date(b.startTime));
    const e = getMadridDateTime(new Date(b.endTime));
    const list = busy.get(s.dateStr) ?? [];
    list.push({ start: s.hours + s.minutes / 60, end: e.dateStr === s.dateStr ? e.hours + e.minutes / 60 : OPERATING_END_HOUR });
    busy.set(s.dateStr, list);
  }
  const today = getMadridDateTime(new Date()).dateStr;
  const days: Record<string, Day> = {};
  for (let d = 1; d <= last; d++) {
    const date = `${month}-${String(d).padStart(2, "0")}`;
    if (date <= today || !isBookableOn(boat, date)) continue;
    const precios = dayPrices(boat.id, date, overrides);
    const hours = Object.keys(precios).map(Number);
    const taken = busy.get(date) ?? [];
    days[date] = {
      alquileres: taken.map((b) => ({ de: b.start, a: b.end })).sort((x, y) => x.de - y.de),
      salidas: hours.length ? freeDepartures(taken, Math.min(...hours)) : [],
      precios,
    };
  }
  return days;
}

export type RequestStatus = "pedida" | "en_curso" | "confirmada" | "cancelada" | "no_disponible";

/** The CRM rental wins (staff closes the deal there); without one, the status staff set on the inquiry. */
export function requestStatus(
  inquiry: { boatId: string; bookingDate: string; status: string },
  rentals: Pick<AccountRental, "boat" | "date" | "status">[],
): RequestStatus {
  const names = CRM_BOAT_NAMES_BY_PUBLIC_ID[inquiry.boatId] ?? [];
  const same = rentals.filter((r) => r.date === inquiry.bookingDate && names.includes(r.boat));
  if (same.some((r) => r.status === "upcoming" || r.status === "completed")) return "confirmada";
  if (same.some((r) => r.status === "pending")) return "en_curso";
  if (same.length) return "cancelada";
  if (inquiry.status === "converted") return "confirmada";
  if (inquiry.status === "lost") return "no_disponible";
  return inquiry.status === "contacted" ? "en_curso" : "pedida";
}

const LEVELS = ["navegacion", "pnb", "per", "patron_yate", "capitan_yate"] as const;
const LEVEL_CODE: Record<(typeof LEVELS)[number], string> = { navegacion: "es:ln", pnb: "es:pnb", per: "es:per", patron_yate: "es:patron_yate", capitan_yate: "es:capitan_yate" };

const peticionSchema = z.object({
  boatId: z.string().min(1).max(64),
  fecha: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  hora: z.string().regex(/^\d{2}:[03]0$/),
  horas: z.number().int().min(1).max(8),
  personas: z.number().int().min(1).max(20),
  /** "otro" = a foreign title: the team checks it. */
  titulo: z.enum([...LEVELS, "otro"]).nullable(),
  nombre: z.string().trim().min(1).max(120).transform(formatPersonName),
  apellidos: z.string().trim().max(160).transform((s) => (s ? formatPersonName(s) : "")),
  email: z.string().trim().toLowerCase().email().max(200),
  prefijo: z.string().regex(/^\+\d{1,4}$/),
  telefono: z.string().regex(/^\d{5,15}$/),
  /** Personal school code; only applied when it is valid for this phone, boat and day. */
  codigo: z.string().max(30).nullable().optional(),
});

const emailSchema = z.object({ email: z.string().trim().toLowerCase().email().max(200) });
const fail = (res: Response, status: number, code: string, message: string) => res.status(status).json({ code, message });

export function registerSchoolAccountRoutes(app: Express) {
  const base = SCHOOL_ACCOUNT_PATH;
  app.use(base, requireKey, limiter);

  const guarded = (what: string, h: (req: Request, res: Response) => Promise<unknown>) => async (req: Request, res: Response) => {
    try {
      await h(req, res);
    } catch (err) {
      logger.error(`[SchoolAccount] ${what} failed`, { error: err instanceof Error ? err.message : String(err) });
      res.status(500).json({ message: "Error interno del servidor" });
    }
  };

  app.get(`${base}/barcos`, guarded("boats", async (_req, res) => {
    const boats = (await storage.getAllBoats()).filter(isOffered);
    res.json({
      barcos: boats.map((b) => ({ id: b.id, nombre: b.name, plazas: b.capacity, conPatron: isCaptainedBoat(b.id) })),
    });
  }));

  app.get(`${base}/calendario`, guarded("calendar", async (req, res) => {
    const q = z.object({ barco: z.string().min(1).max(64), mes: z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/) }).safeParse(req.query);
    if (!q.success) return fail(res, 400, "datos", "Datos no válidos");
    const boat = await storage.getBoat(q.data.barco);
    if (!boat || !isOffered(boat)) return fail(res, 404, "barco", BOAT_NOT_BOOKABLE_MESSAGE);
    res.json({ dias: await monthDays(boat, q.data.mes) });
  }));

  app.post(`${base}/peticion`, guarded("request", async (req, res) => {
    const parsed = peticionSchema.safeParse(req.body);
    if (!parsed.success) return fail(res, 400, "datos", "Datos no válidos");
    const d = parsed.data;
    const boat = await storage.getBoat(d.boatId);
    if (!boat || !isOffered(boat)) return fail(res, 404, "barco", BOAT_NOT_BOOKABLE_MESSAGE);
    if (boat.requiresLicense && !d.titulo) return fail(res, 400, "titulo", "Para este barco hace falta un título náutico.");
    if (d.personas > boat.capacity) return fail(res, 400, "plazas", `En este barco caben ${boat.capacity} personas.`);

    // A second tap or a retry must not become a second request for the team.
    const [dup] = await db.select({ id: whatsappInquiries.id }).from(whatsappInquiries).where(and(
      eq(whatsappInquiries.source, SOURCE), eq(whatsappInquiries.email, d.email), eq(whatsappInquiries.boatId, d.boatId),
      eq(whatsappInquiries.bookingDate, d.fecha), eq(whatsappInquiries.status, "pending"),
    )).limit(1);
    if (dup) return fail(res, 409, "repetida", "Ya tienes una petición de este barco para ese día.");

    const day = (await monthDays(boat, d.fecha.slice(0, 7)))[d.fecha];
    const price = day?.precios[d.horas];
    const slot = day?.salidas.find((s) => s.hora === d.hora);
    if (price == null || !slot || slot.max < d.horas) return fail(res, 409, "ocupado", "Esa hora ya no está libre. Elige otra.");

    const promo = d.codigo
      ? await validatePromoCode(d.codigo, { phone: `${d.prefijo} ${d.telefono}`, boatId: d.boatId, bookingDate: d.fecha })
      : null;
    const coupon = promo?.valid && promo.type === "discount" ? promo : null;
    const total = price - (coupon ? calculateDiscountAmount(coupon, price, price) : 0);
    const level = d.titulo && d.titulo !== "otro" ? d.titulo : null;

    const inquiry = await storage.createWhatsappInquiry({
      boatId: boat.id,
      boatName: boat.name,
      bookingDate: d.fecha,
      preferredTime: d.hora,
      duration: `${d.horas}h`,
      numberOfPeople: d.personas,
      firstName: d.nombre,
      lastName: d.apellidos,
      phonePrefix: d.prefijo,
      phoneNumber: d.telefono,
      email: d.email,
      couponCode: coupon?.code ?? null,
      estimatedTotal: total.toFixed(2),
      language: "es",
      source: SOURCE,
      status: "pending",
      licenseCountry: level ? "ES" : null,
      licenseType: level ? LEVEL_CODE[level] : null,
      licenseVerificationStatus: d.titulo ? (level ? "valid" : "unknown") : null,
      licenseSpanishEquivalent: level,
      notes: `Pedido desde la cuenta de la escuela.${d.titulo === "otro" ? " Dice tener un título extranjero: hay que comprobarlo." : ""}`,
    });
    if (coupon?.code) {
      void storage.useDiscountCode(coupon.code, inquiry.id).catch((err: unknown) =>
        logger.warn("[SchoolAccount] discount use count failed", { error: err instanceof Error ? err.message : String(err) }));
    }
    void sendInquiryAdminNotification(inquiry).catch((err: unknown) =>
      logger.error("[SchoolAccount] admin notification failed", { error: err instanceof Error ? err.message : String(err) }));
    res.status(201).json({ id: inquiry.id, total });
  }));

  // POST so the email never travels in a URL (and therefore never lands in access logs).
  app.post(`${base}/peticiones`, guarded("requests", async (req, res) => {
    const parsed = emailSchema.safeParse(req.body);
    if (!parsed.success) return fail(res, 400, "datos", "Datos no válidos");
    const rows = await db.select().from(whatsappInquiries)
      .where(and(eq(whatsappInquiries.source, SOURCE), sql`lower(${whatsappInquiries.email}) = ${parsed.data.email}`))
      .orderBy(desc(whatsappInquiries.bookingDate)).limit(20);
    const rentals = rows.length ? ((await getAccountRentals(parsed.data.email))?.rentals ?? []) : [];
    res.json({
      peticiones: rows.map((r) => ({
        id: r.id, barcoId: r.boatId, barco: r.boatName, fecha: r.bookingDate, hora: r.preferredTime, horas: parseInt(r.duration),
        personas: r.numberOfPeople, total: r.estimatedTotal ? Number(r.estimatedTotal) : null, estado: requestStatus(r, rentals),
      })),
    });
  }));
}
