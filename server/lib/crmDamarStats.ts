import { CrmHttpError, crmPost } from "./crmBridge";
import { logger } from "./logger";

// Read-only numbers from the operational CRM (NauticFlow), where the REAL confirmed bookings and
// revenue live. This app only captures booking requests, so its own `bookings` table has no
// confirmed-with-amount rows. Contract: server/puente-web.ts in the nauticflow repo.
// Confirmed = paid and not cancelled. Until 2026-12-26 this read a frozen Neon copy.

export interface CrmDamarBookingStats {
  avgTicket: number;
  confirmedCount: number;
  totalRevenue: number;
}

/** Past, confirmed, non-cancelled rentals only: a paid booking for next week has not happened yet.
 *  Customers leaves out rows without a real client, so it is a lower bound. */
export interface CrmDamarLifetimeStats {
  /** ISO date (YYYY-MM-DD) of the first confirmed rental. */
  firstDate: string;
  rentals: number;
  customers: number;
}

interface CrmStats { confirmados: number; ingresos: number; realizados: number; primerDia: string | null; clientes: number }

const STATS_TTL_MS = 60 * 60 * 1000;
let statsCache: { at: number; data: CrmStats } | null = null;

async function getStats(): Promise<CrmStats | null> {
  if (statsCache && Date.now() - statsCache.at < STATS_TTL_MS) return statsCache.data;
  try {
    statsCache = { at: Date.now(), data: await crmPost<CrmStats>("/api/puente-web/estadisticas") };
  } catch (error) {
    logger.warn("[crm] stats error", { error: error instanceof Error ? error.message : String(error) });
  }
  return statsCache?.data ?? null; // the last known numbers beat none
}

const cents = (n: number) => Math.round(n * 100) / 100;

export async function getCrmDamarBookingStats(): Promise<CrmDamarBookingStats | null> {
  const s = await getStats();
  if (!s) return null;
  return { confirmedCount: s.confirmados, totalRevenue: cents(s.ingresos), avgTicket: s.confirmados ? cents(s.ingresos / s.confirmados) : 0 };
}

export async function getCrmDamarLifetimeStats(): Promise<CrmDamarLifetimeStats | null> {
  const s = await getStats();
  return s?.primerDia ? { firstDate: s.primerDia, rentals: s.realizados, customers: s.clientes } : null;
}

// ── Referral codes (CRM "trae a un amigo") ───────────────────────────────────
// The CRM issues one personal code per customer (CBRB-NAME99; older DAMAR- ones
// are still valid). A friend can type it in the booking form: it is NOT a
// discount, it grants a free Premium Pack that the CRM applies on the rental.
// Read-only existence check, cached (negatives too, so a typo retyped ten times
// hits the cache, not the CRM).

const REFERRAL_TTL_MS = 10 * 60 * 1000;
const referralCache = new Map<string, { at: number; valid: boolean }>();

/** true/false = the code exists or not. null = infra failure (NOT "not found"). */
export async function isCrmReferralCode(code: string): Promise<boolean | null> {
  const normalized = code.trim().toUpperCase();

  const hit = referralCache.get(normalized);
  if (hit && Date.now() - hit.at < REFERRAL_TTL_MS) return hit.valid;

  try {
    const { existe: valid } = await crmPost<{ existe: boolean }>("/api/puente-web/codigo-referido", { codigo: normalized });
    // ponytail: dumb purge instead of an LRU; the key space is tiny.
    if (referralCache.size > 500) referralCache.clear();
    referralCache.set(normalized, { at: Date.now(), valid });
    return valid;
  } catch (error) {
    logger.warn("[crmdamar] referral code lookup error", {
      error: error instanceof Error ? error.message : String(error),
    });
    return null;
  }
}

/**
 * Ask the CRM for a customer's own referral code (creating it lazily there) so
 * the post-trip email can hand out the SAME programme the CRM runs. This endpoint
 * takes CRM_API_KEY, not the bridge key.
 *
 * "not_found" = the customer has no CRM record (final). null = infra failure
 * (missing config, CRM down, timeout) → the caller should retry later.
 */
export async function fetchCrmReferralCode(
  email: string | null,
  phone: string | null,
): Promise<string | "not_found" | null> {
  try {
    const data = await crmPost<{ referralCode?: string }>(
      "/api/referral-code/lookup",
      { email: email || undefined, telefono: phone || undefined },
      process.env.CRM_API_KEY,
    );
    return data.referralCode || null;
  } catch (error) {
    if (error instanceof CrmHttpError && error.status === 404) return "not_found";
    logger.warn("[crm] referral code lookup error", { error: error instanceof Error ? error.message : String(error) });
    return null;
  }
}

// ── Attributed bookings, per-lead with a time window ─────────────────────────
// A lead (this app's inquiry, carrying utm/fbclid) is contact-matched against
// crmdamar's confirmed bookings by email or last-9-digit phone. Because
// rentals_real has NO creation timestamp (only `date` = trip day) we anchor the
// window on clients_real.fecha_registro (customer sign-up) OR the trip date, so
// a recurring customer's OLD booking isn't credited to a brand-new lead.

export interface LeadForMatch {
  inquiryId: string; // whatsapp_inquiries.id is a varchar/uuid, not a serial
  createdAt: Date;
  email: string | null;
  phone9: string | null;
}

export interface MatchedBooking {
  inquiryId: string;
  tripDate: string; // YYYY-MM-DD
  total: number;
  boatType: string | null;
  clientRegisteredAt: string | null;
}

interface CrmConversion {
  id: number;
  fecha: string;
  total: number;
  barco: string | null;
  alta: string | null;
  correo: string | null;
  telefono: string | null;
}

/**
 * Match a batch of attributed leads against confirmed crmdamar bookings.
 * Applies the time window and deduplicates a booking that several inquiries of
 * the same person would otherwise multiply. Read-only. Throws if the CRM cannot be
 * read: an empty list would show a channel as producing no bookings.
 */
export async function matchAttributedBookings(
  leads: LeadForMatch[]
): Promise<MatchedBooking[]> {
  if (leads.length === 0) return [];

  const emails = [
    ...new Set(
      leads.map(l => l.email?.toLowerCase()).filter((e): e is string => !!e && e.includes("@"))
    ),
  ];
  const phones9 = [
    ...new Set(leads.map(l => l.phone9).filter((p): p is string => !!p && p.length >= 7)),
  ];
  if (emails.length === 0 && phones9.length === 0) return [];

  // The CRM filters by contact; window and dedupe happen here.
  const { reservas } = await crmPost<{ reservas: CrmConversion[] }>("/api/puente-web/conversiones", { correos: emails, telefonos: phones9 });

  const WINDOW_MS = 2 * 24 * 60 * 60 * 1000; // sign-up up to 2 days before the lead
  const out: MatchedBooking[] = [];
  const seenBooking = new Set<number>();

  for (const lead of leads) {
    const em = lead.email?.toLowerCase() || null;
    const ph = lead.phone9 && lead.phone9.length >= 7 ? lead.phone9 : null;
    // Window: client signed up around/after the lead, OR trip is on/after the lead day.
    const leadDay = Date.UTC(lead.createdAt.getUTCFullYear(), lead.createdAt.getUTCMonth(), lead.createdAt.getUTCDate());
    for (const b of reservas) {
      if (!((em && b.correo === em) || (ph && b.telefono === ph))) continue;
      const regOk = b.alta ? Date.parse(b.alta) >= leadDay - WINDOW_MS : false;
      const tripOk = b.fecha ? Date.parse(b.fecha) >= leadDay : false;
      if ((!regOk && !tripOk) || seenBooking.has(b.id)) continue;
      seenBooking.add(b.id);
      out.push({ inquiryId: lead.inquiryId, tripDate: b.fecha, total: cents(b.total), boatType: b.barco, clientRegisteredAt: b.alta });
    }
  }
  return out;
}
