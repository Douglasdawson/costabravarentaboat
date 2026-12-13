import { neon } from "@neondatabase/serverless";
import { logger } from "./logger";

// Read-only look at the CRM (crmdamar) rentals of ONE customer, keyed by their VERIFIED email.
// Phone is deliberately not a key: it is typed at sign-up and never verified, so matching on it
// would let anyone read someone else's rentals. rentals_real has no client id, only client_dni,
// so we go email -> clients_real.dni -> rentals_real.client_dni (same bridge as crmDamarStats).

export type RentalStatus = "completed" | "upcoming" | "pending" | "cancelled";

export interface AccountRental {
  id: number;
  boat: string;
  /** ISO date YYYY-MM-DD */
  date: string;
  startTime: string;
  durationHours: number;
  persons: number;
  total: number;
  status: RentalStatus;
  /** Completed, paid and not free (club outings are total 0): earns loyalty credit. */
  earnsCredit: boolean;
}

export interface AccountRentals {
  rentals: AccountRental[];
  eligibleCount: number;
}

interface Row {
  id: number;
  boat_type: string;
  d: string | null;
  start_time: string;
  duration: number;
  persons: number;
  total: number;
  estado_reserva: string;
  cancelled: boolean;
  is_past: boolean;
}

export function rowToRental(r: Row): AccountRental {
  const paid = r.estado_reserva === "reserva_pagada";
  const status: RentalStatus = r.cancelled
    ? "cancelled"
    : !paid
      ? "pending"
      : r.is_past
        ? "completed"
        : "upcoming";
  return {
    id: r.id,
    boat: r.boat_type,
    date: r.d ?? "",
    startTime: r.start_time,
    durationHours: r.duration,
    persons: r.persons,
    total: Number(r.total),
    status,
    earnsCredit: status === "completed" && Number(r.total) > 0,
  };
}

export async function getAccountRentals(verifiedEmail: string): Promise<AccountRentals | null> {
  const url = process.env.CRMDAMAR_DATABASE_URL;
  if (!url) return null;
  try {
    const sql = neon(url);
    // date is TEXT with mixed formats (DD/MM/YYYY and ISO); unparseable rows are dropped by the
    // CASE returning NULL, never guessed.
    const rows = (await sql`
      WITH me AS (
        SELECT dni FROM clients_real
        WHERE lower(trim(email)) = ${verifiedEmail}
          AND dni NOT IN ('', 'PENDIENTE', 'ANONIMIZADO')
      ), r AS (
        SELECT id, boat_type, start_time, duration, persons, total, estado_reserva,
               (cancelled_rain OR cancelled_sea OR cancelled_wind OR cancelled_breakdown OR cancelled_overbooking) AS cancelled,
               CASE WHEN date ~ '^[0-9]{2}/[0-9]{2}/[0-9]{4}$' THEN to_date(date, 'DD/MM/YYYY')
                    WHEN date ~ '^[0-9]{4}-[0-9]{2}-[0-9]{2}' THEN left(date, 10)::date END AS dd
        FROM rentals_real
        WHERE client_dni IN (SELECT dni FROM me)
      )
      SELECT id, boat_type, to_char(dd, 'YYYY-MM-DD') AS d, start_time, duration, persons, total,
             estado_reserva, cancelled,
             (dd < (now() AT TIME ZONE 'Europe/Madrid')::date) AS is_past
      FROM r WHERE dd IS NOT NULL
      ORDER BY dd DESC, start_time DESC
    `) as unknown as Row[];
    const rentals = rows.map(rowToRental);
    return { rentals, eligibleCount: rentals.filter((x) => x.earnsCredit).length };
  } catch (err) {
    logger.error("[SiteAccount] CRM rentals lookup failed", { error: err instanceof Error ? err.message : String(err) });
    return null;
  }
}
