import { crmPost } from "./crmBridge";
import { logger } from "./logger";

// Rentals of ONE customer, asked to NauticFlow (the CRM) by their VERIFIED email. Phone is
// deliberately not a key: it is typed at sign-up and never verified, so matching on it would let
// anyone read someone else's rentals. The CRM does the matching and returns no personal data.
// Contract: POST /api/cuenta/alquileres-web, server/cuenta.ts in the nauticflow repo.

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

export interface CrmRental {
  id: number;
  barco: string;
  fecha: string;
  hora: string;
  minutos: number;
  personas: number;
  total: number;
  pagado: boolean;
  cancelado: boolean;
  noShow: boolean;
}

export function toAccountRental(r: CrmRental, today: string): AccountRental {
  const status: RentalStatus = r.cancelado || r.noShow
    ? "cancelled"
    : !r.pagado
      ? "pending"
      : r.fecha < today
        ? "completed"
        : "upcoming";
  return {
    id: r.id,
    boat: r.barco,
    date: r.fecha,
    startTime: r.hora,
    durationHours: r.minutos / 60,
    persons: r.personas,
    total: r.total,
    status,
    earnsCredit: status === "completed" && r.total > 0,
  };
}

/** null = the CRM could not be asked. Never an empty list: that would read as "you have no rentals". */
export async function getAccountRentals(verifiedEmail: string): Promise<AccountRentals | null> {
  try {
    const { alquileres } = await crmPost<{ alquileres: CrmRental[] }>("/api/cuenta/alquileres-web", { email: verifiedEmail });
    const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Madrid" }).format(new Date());
    const rentals = alquileres.map((r) => toAccountRental(r, today));
    return { rentals, eligibleCount: rentals.filter((x) => x.earnsCredit).length };
  } catch (err) {
    logger.error("[SiteAccount] CRM rentals lookup failed", { error: err instanceof Error ? err.message : String(err) });
    return null;
  }
}
