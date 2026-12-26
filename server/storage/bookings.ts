import {
  db, eq, and, or, gte, lte, lt, gt, inArray, sql, isNull, desc,
  boats, bookings, bookingExtras, maintenanceLogs,
  type Boat, type Booking, type InsertBooking,
  type BookingExtra, type InsertBookingExtra,
} from "./base";

/** Lightweight type for social proof notifications — no sensitive data */
export interface SocialProofBooking {
  customerName: string;
  customerNationality: string;
  bookingDate: Date;
  startTime: Date;
  numberOfPeople: number;
  totalHours: number;
  boatId: string;
  boatName: string;
  createdAt: Date;
}
import { randomUUID } from "crypto";
import { logger } from "../lib/logger";
import { TURNAROUND_MINUTES } from "@shared/constants";
import { getCrmDamarBusyIntervals, fetchCrmBusyIntervals, CRM_BOAT_NAMES_BY_PUBLIC_ID, CRM_FLEET_UNITS } from "../lib/crmDamarAvailability";

// Minimal shape the availability routes actually read off a "booking" — real rows
// (Booking) satisfy this structurally, and it's all a CRM DAMAR-sourced busy interval
// needs to carry, without having to fabricate a full fake Booking row.
export type CalendarEntry = Pick<Booking, "boatId" | "startTime" | "endTime" | "bookingStatus">;

// Boats that share the same physical vessel
const sharedBoatIds: Record<string, string[]> = {
  "pacific-craft-625": ["pacific-craft-625", "excursion-privada"],
  "excursion-privada": ["excursion-privada", "pacific-craft-625"],
};

function getBoatIdsToCheck(boatId: string): string[] {
  return sharedBoatIds[boatId] || [boatId];
}

export async function createBooking(booking: InsertBooking): Promise<Booking> {
  const [newBooking] = await db
    .insert(bookings)
    .values({
      ...booking,
      cancelationToken: booking.cancelationToken ?? randomUUID(),
    })
    .returning();
  return newBooking;
}

export async function getBooking(id: string): Promise<Booking | undefined> {
  const [booking] = await db.select().from(bookings).where(eq(bookings.id, id));
  return booking || undefined;
}

export async function getBookingsByDate(date: Date): Promise<Booking[]> {
  const startOfDay = new Date(date);
  startOfDay.setHours(0, 0, 0, 0);
  const endOfDay = new Date(date);
  endOfDay.setHours(23, 59, 59, 999);

  return await db
    .select()
    .from(bookings)
    .where(
      and(
        gte(bookings.startTime, startOfDay),
        lte(bookings.startTime, endOfDay),
        eq(bookings.bookingStatus, "confirmed")
      )
    );
}

export async function getBookingsByBoatAndDateRange(boatId: string, startDate: Date, endDate: Date): Promise<Booking[]> {
  return await db
    .select()
    .from(bookings)
    .where(
      and(
        eq(bookings.boatId, boatId),
        gte(bookings.startTime, startDate),
        lte(bookings.endTime, endDate),
        inArray(bookings.bookingStatus, ["hold", "pending_payment", "confirmed"])
      )
    );
}

/** Strict bounds in the three checks: leaving exactly TURNAROUND_MINUTES after a return is fine. */
export async function getOverlappingBookingsWithBuffer(boatId: string, startTime: Date, endTime: Date): Promise<Booking[]> {
  const bufferStart = new Date(startTime.getTime() - TURNAROUND_MINUTES * 60 * 1000);
  const bufferEnd = new Date(endTime.getTime() + TURNAROUND_MINUTES * 60 * 1000);

  return await db
    .select()
    .from(bookings)
    .where(
      and(
        eq(bookings.boatId, boatId),
        lt(bookings.startTime, bufferEnd),
        gt(bookings.endTime, bufferStart),
        inArray(bookings.bookingStatus, ["hold", "pending_payment", "confirmed"])
      )
    );
}

export async function updateBooking(id: string, updates: Partial<InsertBooking>): Promise<Booking | undefined> {
  const [updatedBooking] = await db
    .update(bookings)
    .set(updates)
    .where(eq(bookings.id, id))
    .returning();
  return updatedBooking || undefined;
}

/**
 * Atomically promote a hold to "requested", stamping the real customer data.
 * The conditional WHERE (only hold/pending_payment) means a concurrent admin
 * confirmation is NOT clobbered back to "requested": if the row is no longer a
 * hold, zero rows update and this returns undefined so the caller can re-read.
 * Also clears expiresAt so a promoted booking is never treated as an expired quote.
 */
export async function promoteHoldToRequested(
  id: string,
  updates: Partial<InsertBooking>,
): Promise<Booking | undefined> {
  const [updated] = await db
    .update(bookings)
    .set({ ...updates, bookingStatus: "requested", paymentStatus: "pending", expiresAt: null })
    .where(and(eq(bookings.id, id), inArray(bookings.bookingStatus, ["hold", "pending_payment"])))
    .returning();
  return updated || undefined;
}

export async function updateBookingPaymentStatus(id: string, status: string, stripePaymentIntentId?: string): Promise<Booking | undefined> {
  const updateData: Record<string, unknown> = { paymentStatus: status };
  if (stripePaymentIntentId) {
    updateData.stripePaymentIntentId = stripePaymentIntentId;
  }

  const [updatedBooking] = await db
    .update(bookings)
    .set(updateData)
    .where(eq(bookings.id, id))
    .returning();
  return updatedBooking || undefined;
}

export async function updateBookingWhatsAppStatus(id: string, confirmationSent?: boolean, reminderSent?: boolean): Promise<Booking | undefined> {
  const updateData: Record<string, unknown> = {};
  if (confirmationSent !== undefined) {
    updateData.whatsappConfirmationSent = confirmationSent;
  }
  if (reminderSent !== undefined) {
    updateData.whatsappReminderSent = reminderSent;
  }

  const [updatedBooking] = await db
    .update(bookings)
    .set(updateData)
    .where(eq(bookings.id, id))
    .returning();
  return updatedBooking || undefined;
}

export async function getAllBookings(tenantId?: string): Promise<Booking[]> {
  if (tenantId) {
    return await db.select().from(bookings).where(eq(bookings.tenantId, tenantId));
  }
  return await db.select().from(bookings);
}

export async function getConfirmedBookings(tenantId?: string): Promise<Booking[]> {
  const conditions = [eq(bookings.bookingStatus, "confirmed")];
  if (tenantId) conditions.push(eq(bookings.tenantId, tenantId));
  return await db
    .select()
    .from(bookings)
    .where(and(...conditions));
}

export async function getConfirmedBookingsWithEmail(tenantId?: string): Promise<Booking[]> {
  const conditions = [
    eq(bookings.bookingStatus, "confirmed"),
    sql`${bookings.customerEmail} IS NOT NULL AND ${bookings.customerEmail} != ''`,
  ];
  if (tenantId) conditions.push(eq(bookings.tenantId, tenantId));
  return await db
    .select()
    .from(bookings)
    .where(and(...conditions));
}

export async function getBookingsByCustomer(customerId: string, email: string | null, phone: string | null, tenantId?: string): Promise<Booking[]> {
  const orConditions = [eq(bookings.customerId, customerId)];
  if (email) orConditions.push(eq(bookings.customerEmail, email));
  if (phone) orConditions.push(eq(bookings.customerPhone, phone));

  const conditions = [or(...orConditions)];
  if (tenantId) conditions.push(eq(bookings.tenantId, tenantId));

  return await db
    .select()
    .from(bookings)
    .where(and(...conditions))
    .orderBy(sql`${bookings.startTime} DESC`);
}

export async function getBookingByCancelationToken(token: string): Promise<Booking | undefined> {
  const [booking] = await db
    .select()
    .from(bookings)
    .where(eq(bookings.cancelationToken, token));
  return booking || undefined;
}

export async function cancelBookingByToken(token: string): Promise<{ booking: Booking; refundAmount: number; refundPercentage: number } | undefined> {
  const booking = await getBookingByCancelationToken(token);
  if (!booking) return undefined;

  if (!['confirmed', 'pending_payment'].includes(booking.bookingStatus)) return undefined;

  const [updated] = await db
    .update(bookings)
    .set({ bookingStatus: 'cancelled' })
    .where(
      and(
        eq(bookings.cancelationToken, token),
        inArray(bookings.bookingStatus, ['confirmed', 'pending_payment'])
      )
    )
    .returning();

  if (!updated) return undefined;
  return { booking: updated, refundAmount: 0, refundPercentage: 0 };
}

/**
 * Booking requests awaiting the team's action. A "requested" booking is a
 * submitted reservation request that hasn't been confirmed or cancelled yet --
 * exactly the warm lead that goes cold if nobody follows up. Surfaced in the
 * CRM as a safety net that is independent of the email/WhatsApp notification
 * channels (which can silently break when an env var is lost in prod).
 */
export async function getUnattendedBookingRequests(params: {
  sinceDays?: number;
  limit?: number;
} = {}): Promise<Booking[]> {
  const { sinceDays = 30, limit = 50 } = params;
  return await db
    .select()
    .from(bookings)
    .where(
      and(
        eq(bookings.bookingStatus, "requested"),
        gte(bookings.createdAt, sql`NOW() - (${sinceDays} * INTERVAL '1 day')`)
      )
    )
    .orderBy(desc(bookings.createdAt))
    .limit(limit);
}

export async function getPaginatedBookings(params: {
  page: number;
  limit: number;
  status?: string;
  search?: string;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
}): Promise<{
  data: Booking[];
  total: number;
  page: number;
  totalPages: number;
}> {
  const { page, limit, status, search, sortBy = "startTime", sortOrder = "desc" } = params;
  const offset = (page - 1) * limit;

  const conditions = [];

  if (status && status !== "all") {
    conditions.push(eq(bookings.bookingStatus, status));
  }

  if (search) {
    const searchLower = `%${search.toLowerCase()}%`;
    conditions.push(
      or(
        sql`LOWER(${bookings.customerName}) LIKE ${searchLower}`,
        sql`LOWER(${bookings.customerSurname}) LIKE ${searchLower}`,
        sql`LOWER(COALESCE(${bookings.customerEmail}, '')) LIKE ${searchLower}`,
        sql`LOWER(${bookings.customerPhone}) LIKE ${searchLower}`,
        sql`LOWER(${bookings.boatId}) LIKE ${searchLower}`
      )
    );
  }

  const whereClause = conditions.length > 0 ? and(...conditions) : undefined;

  const countResult = await db
    .select({ count: sql<number>`COUNT(*)::int` })
    .from(bookings)
    .where(whereClause);

  const total = countResult[0]?.count ?? 0;
  const totalPages = Math.ceil(total / limit);

  const sortColumnSql =
    sortBy === "createdAt" ? sql`${bookings.createdAt}`
    : sortBy === "bookingDate" ? sql`${bookings.bookingDate}`
    : sortBy === "customerName" ? sql`${bookings.customerName}`
    : sortBy === "boatId" ? sql`${bookings.boatId}`
    : sortBy === "totalAmount" ? sql`CAST(${bookings.totalAmount} AS NUMERIC)`
    : sortBy === "bookingStatus" ? sql`${bookings.bookingStatus}`
    : sql`${bookings.startTime}`;

  const orderSql = sortOrder === "asc"
    ? sql`${sortColumnSql} ASC`
    : sql`${sortColumnSql} DESC`;

  const data = await db
    .select()
    .from(bookings)
    .where(whereClause)
    .orderBy(orderSql)
    .limit(limit)
    .offset(offset);

  return { data, total, page, totalPages };
}

export async function getBookingsForCalendar(params: {
  startDate: Date;
  endDate: Date;
  boatId?: string;
}): Promise<Booking[]> {
  const { startDate, endDate, boatId } = params;

  const conditions = [
    lte(bookings.startTime, endDate),
    gte(bookings.endTime, startDate),
  ];

  if (boatId) {
    conditions.push(eq(bookings.boatId, boatId));
  }

  return await db
    .select()
    .from(bookings)
    .where(and(...conditions));
}

// Booking extras methods
export async function createBookingExtra(extra: InsertBookingExtra): Promise<BookingExtra> {
  const [newExtra] = await db
    .insert(bookingExtras)
    .values(extra)
    .returning();
  return newExtra;
}

export async function getBookingExtras(bookingId: string): Promise<BookingExtra[]> {
  return await db
    .select()
    .from(bookingExtras)
    .where(eq(bookingExtras.bookingId, bookingId));
}

// CRM DAMAR busy intervals for a boat+range, shaped as CalendarEntry so callers can
// merge them straight into a bookings array without caring where each row came from.
// `strict` throws when the CRM cannot be read, instead of treating it as free.
async function crmDamarEntriesForBoat(boatId: string, rangeStart: Date, rangeEnd: Date, strict = false): Promise<CalendarEntry[]> {
  // Expand shared hulls, exactly as the own-bookings query does above (inArray boatIds):
  // the Pacific page must also block on excursion/fireworks bookings in the CRM — same
  // physical hull. Without this the CRM side ignored sharedBoatIds while the local side
  // honoured it, so a CRM excursion left the Pacific bookable (double-booking of one boat).
  const crmNames = [...new Set(getBoatIdsToCheck(boatId).flatMap((id) => CRM_BOAT_NAMES_BY_PUBLIC_ID[id] ?? []))];
  if (crmNames.length === 0) return [];
  const busy = await (strict ? fetchCrmBusyIntervals : getCrmDamarBusyIntervals)(crmNames, rangeStart, rangeEnd, CRM_FLEET_UNITS[boatId] ?? 1);
  return busy.map((iv) => ({
    boatId,
    startTime: iv.start,
    endTime: iv.end,
    bookingStatus: "confirmed",
  }));
}

export async function getDailyBookings(boatId: string, date: Date, tenantId?: string, strict = false): Promise<CalendarEntry[]> {
  const startOfDay = new Date(date);
  startOfDay.setHours(0, 0, 0, 0);
  const endOfDay = new Date(date);
  endOfDay.setHours(23, 59, 59, 999);
  const boatIds = getBoatIdsToCheck(boatId);

  const conditions = [
    inArray(bookings.boatId, boatIds),
    lte(bookings.startTime, endOfDay),
    gte(bookings.endTime, startOfDay),
    inArray(bookings.bookingStatus, ["hold", "pending_payment", "confirmed"]),
  ];
  if (tenantId) conditions.push(eq(bookings.tenantId, tenantId));

  const [own, crm] = await Promise.all([
    db.select().from(bookings).where(and(...conditions)),
    crmDamarEntriesForBoat(boatId, startOfDay, endOfDay, strict),
  ]);
  return [...own, ...crm];
}

export async function getMonthlyBookings(boatId: string, year: number, month: number, tenantId?: string): Promise<CalendarEntry[]> {
  const startDate = new Date(year, month - 1, 1);
  const endDate = new Date(year, month, 0, 23, 59, 59, 999);
  const boatIds = getBoatIdsToCheck(boatId);

  const conditions = [
    inArray(bookings.boatId, boatIds),
    gte(bookings.startTime, startDate),
    lte(bookings.endTime, endDate),
    inArray(bookings.bookingStatus, ["hold", "pending_payment", "confirmed"]),
  ];
  if (tenantId) conditions.push(eq(bookings.tenantId, tenantId));

  const [own, crm] = await Promise.all([
    db.select().from(bookings).where(and(...conditions)),
    crmDamarEntriesForBoat(boatId, startDate, endDate),
  ]);
  return [...own, ...crm];
}

export async function checkAvailability(boatId: string, startTime: Date, endTime: Date): Promise<boolean> {
  const isDevelopment = process.env.NODE_ENV === "development";

  const [boat] = await db
    .select({ isActive: boats.isActive })
    .from(boats)
    .where(eq(boats.id, boatId));

  if (!boat || !boat.isActive) {
    if (isDevelopment) {
      logger.debug("Availability check: boat is inactive or not found", { boatId });
    }
    return false;
  }

  const bufferStart = new Date(startTime.getTime() - TURNAROUND_MINUTES * 60 * 1000);
  const bufferEnd = new Date(endTime.getTime() + TURNAROUND_MINUTES * 60 * 1000);
  const boatIds = getBoatIdsToCheck(boatId);

  const conflictingBookings = await db
    .select()
    .from(bookings)
    .where(
      and(
        inArray(bookings.boatId, boatIds),
        inArray(bookings.bookingStatus, ["hold", "pending_payment", "confirmed"]),
        and(
          lt(bookings.startTime, bufferEnd),
          gt(bookings.endTime, bufferStart)
        )
      )
    );

  if (isDevelopment) {
    logger.debug("Availability check for boat", {
      boatId,
      requested: `${startTime.toISOString()} to ${endTime.toISOString()}`,
      buffer: `${TURNAROUND_MINUTES}min: ${bufferStart.toISOString()} to ${bufferEnd.toISOString()}`,
      conflictingBookings: conflictingBookings.length,
      conflicts: conflictingBookings.map((booking, i) => ({
        index: i + 1,
        startTime: booking.startTime.toISOString(),
        endTime: booking.endTime.toISOString(),
        status: booking.bookingStatus,
      })),
    });
  }

  if (conflictingBookings.length > 0) {
    return false;
  }

  const maintenanceConflicts = await db
    .select()
    .from(maintenanceLogs)
    .where(
      and(
        // Check maintenance across every boat sharing the same physical hull, not just
        // the requested boatId — otherwise the twin (e.g. excursion-privada vs
        // pacific-craft-625) could be rented while the hull is in maintenance.
        inArray(maintenanceLogs.boatId, boatIds),
        inArray(maintenanceLogs.status, ["scheduled", "in_progress"]),
        or(
          and(
            lte(maintenanceLogs.date, endTime),
            gte(maintenanceLogs.nextDueDate, startTime)
          ),
          and(
            isNull(maintenanceLogs.nextDueDate),
            gte(maintenanceLogs.date, startTime),
            lte(maintenanceLogs.date, endTime)
          )
        )
      )
    );

  if (isDevelopment) {
    logger.debug("Availability check maintenance conflicts", {
      boatId,
      maintenanceConflicts: maintenanceConflicts.length,
      conflicts: maintenanceConflicts.map((log, i) => ({
        index: i + 1,
        date: log.date.toISOString(),
        nextDueDate: log.nextDueDate ? log.nextDueDate.toISOString() : null,
        status: log.status,
      })),
    });
  }

  return maintenanceConflicts.length === 0;
}

/**
 * Atomically check availability and create a hold booking.
 * Uses a serializable transaction to prevent TOCTOU race conditions
 * where two concurrent requests both pass availability check.
 */
export async function checkAvailabilityAndCreateBooking(
  boatId: string,
  startTime: Date,
  endTime: Date,
  bookingData: InsertBooking
): Promise<{ available: true; booking: Booking } | { available: false; booking: null }> {
  const bufferStart = new Date(startTime.getTime() - TURNAROUND_MINUTES * 60 * 1000);
  const bufferEnd = new Date(endTime.getTime() + TURNAROUND_MINUTES * 60 * 1000);
  const boatIds = getBoatIdsToCheck(boatId);

  // Stable key for the physical hull (all boatIds that share it), so two concurrent
  // requests for different logical boats on the same hull serialize against each other.
  const hullKey = [...boatIds].sort().join(",");

  try {
    return await db.transaction(async (tx) => {
    // Serialize the whole check-then-insert per physical hull. SELECT ... FOR UPDATE
    // cannot lock a not-yet-existing row, so under READ COMMITTED two first-inserts for
    // the same hull could both pass the availability check; the advisory lock closes
    // that gap (the DB EXCLUDE only compares equal boat_id, not shared hulls).
    await tx.execute(sql`SELECT pg_advisory_xact_lock(hashtext(${hullKey}))`);

    // Lock: SELECT FOR UPDATE on conflicting bookings to serialize concurrent requests
    const conflictingBookings = await tx
      .select({ id: bookings.id })
      .from(bookings)
      .where(
        and(
          inArray(bookings.boatId, boatIds),
          inArray(bookings.bookingStatus, ["hold", "pending_payment", "confirmed"]),
          and(
            lt(bookings.startTime, bufferEnd),
            gt(bookings.endTime, bufferStart)
          )
        )
      )
      .for("update");

    if (conflictingBookings.length > 0) {
      return { available: false as const, booking: null };
    }

    // Check maintenance conflicts
    const maintenanceConflicts = await tx
      .select({ id: maintenanceLogs.id })
      .from(maintenanceLogs)
      .where(
        and(
          // Same physical-hull scoping as the bookings check above (boatIds), so
          // maintenance on one twin blocks renting the other.
          inArray(maintenanceLogs.boatId, boatIds),
          inArray(maintenanceLogs.status, ["scheduled", "in_progress"]),
          or(
            and(
              lte(maintenanceLogs.date, endTime),
              gte(maintenanceLogs.nextDueDate, startTime)
            ),
            and(
              isNull(maintenanceLogs.nextDueDate),
              gte(maintenanceLogs.date, startTime),
              lte(maintenanceLogs.date, endTime)
            )
          )
        )
      );

    if (maintenanceConflicts.length > 0) {
      return { available: false as const, booking: null };
    }

    // Create the booking within the same transaction
    const [newBooking] = await tx
      .insert(bookings)
      .values({
        ...bookingData,
        cancelationToken: bookingData.cancelationToken ?? randomUUID(),
      })
      .returning();

    return { available: true as const, booking: newBooking };
    });
  } catch (error: unknown) {
    // Postgres 23P01 = exclusion_violation from the no_overlapping_bookings GiST
    // constraint (a same-boat race that slipped past the app-level check). Treat it as
    // "not available" so the caller returns a clean 409, not a 500.
    const code = (error as { code?: string } | null)?.code;
    if (code === "23P01") {
      return { available: false as const, booking: null };
    }
    throw error;
  }
}

export async function cleanupExpiredHolds(): Promise<number> {
  const now = new Date();
  const expiredHolds = await db
    .select({ id: bookings.id })
    .from(bookings)
    .where(and(eq(bookings.bookingStatus, "hold"), lte(bookings.expiresAt!, now)));

  if (expiredHolds.length === 0) return 0;

  await db
    .delete(bookings)
    .where(and(eq(bookings.bookingStatus, "hold"), lte(bookings.expiresAt!, now)));

  return expiredHolds.length;
}

// ===== EMAIL / SCHEDULER METHODS =====

export async function getUpcomingBookingsForReminder(hoursAhead: number, tenantId?: string): Promise<Booking[]> {
  const now = new Date();
  const windowStart = new Date(now.getTime() + (hoursAhead - 2) * 60 * 60 * 1000);
  const windowEnd = new Date(now.getTime() + (hoursAhead + 2) * 60 * 60 * 1000);

  const conditions = [
    eq(bookings.bookingStatus, "confirmed"),
    eq(bookings.emailReminderSent, false),
    gte(bookings.startTime, windowStart),
    lte(bookings.startTime, windowEnd),
  ];
  if (tenantId) conditions.push(eq(bookings.tenantId, tenantId));

  return await db
    .select()
    .from(bookings)
    .where(and(...conditions));
}

export async function getCompletedBookingsForThankYou(hoursAfter: number, tenantId?: string): Promise<Booking[]> {
  const now = new Date();
  // Lower bound: earliest the trip must have ended for the thank-you to make sense.
  // Upper bound: up to 72h ago, so if cron misses the ideal hour the booking isn't
  // lost forever. Retry while either channel still hasn't been sent — caller
  // (processThankYou) is idempotent per channel and won't re-send a successful one.
  const windowEnd = new Date(now.getTime() - (hoursAfter - 2) * 60 * 60 * 1000);
  const windowStart = new Date(now.getTime() - 72 * 60 * 60 * 1000);

  const conditions = [
    inArray(bookings.bookingStatus, ["confirmed", "completed"]),
    or(
      eq(bookings.emailThankYouSent, false),
      eq(bookings.whatsappThankYouSent, false),
    ),
    gte(bookings.endTime, windowStart),
    lte(bookings.endTime, windowEnd),
  ];
  if (tenantId) conditions.push(eq(bookings.tenantId, tenantId));

  return await db
    .select()
    .from(bookings)
    .where(and(...conditions));
}

export async function autoCompleteBookings(tenantId?: string): Promise<number> {
  const now = new Date();
  const conditions = [
    eq(bookings.bookingStatus, "confirmed"),
    lt(bookings.endTime, now),
  ];
  if (tenantId) conditions.push(eq(bookings.tenantId, tenantId));

  const result = await db
    .update(bookings)
    .set({ bookingStatus: "completed" })
    .where(and(...conditions))
    .returning({ id: bookings.id });
  return result.length;
}

export async function isRepeatCustomer(email: string, tenantId?: string): Promise<boolean> {
  const conditions = [
    eq(bookings.customerEmail, email.toLowerCase().trim()),
    eq(bookings.bookingStatus, "confirmed"),
  ];
  if (tenantId) conditions.push(eq(bookings.tenantId, tenantId));

  const result = await db
    .select()
    .from(bookings)
    .where(and(...conditions))
    .limit(2);

  return result.length > 1;
}

export async function updateBookingEmailStatus(id: string, reminderSent?: boolean, thankYouSent?: boolean): Promise<Booking | undefined> {
  const updateData: Record<string, boolean> = {};
  if (reminderSent !== undefined) {
    updateData.emailReminderSent = reminderSent;
  }
  if (thankYouSent !== undefined) {
    updateData.emailThankYouSent = thankYouSent;
  }

  const [updatedBooking] = await db
    .update(bookings)
    .set(updateData)
    .where(eq(bookings.id, id))
    .returning();
  return updatedBooking || undefined;
}

export async function updateBookingWhatsAppThankYouStatus(id: string, sent: boolean): Promise<void> {
  await db
    .update(bookings)
    .set({ whatsappThankYouSent: sent })
    .where(eq(bookings.id, id));
}

// ===== POST-RENTAL FLYWHEEL =====

/**
 * Get completed bookings eligible for review request (~24h after completion).
 * Note: The existing thank-you email already includes a review CTA. This query
 * catches any bookings where the dedicated reviewRequestSent flag is still false,
 * allowing a standalone review-only reminder for bookings that may have missed
 * the thank-you flow or to re-prompt via a different channel.
 */
export async function getBookingsForReviewRequest(tenantId?: string): Promise<Booking[]> {
  const now = new Date();
  // 22h lower bound = give the customer a full day to settle after the trip.
  // 72h upper bound = tolerate cron outages. reviewRequestSent=false prevents duplicates.
  const windowStart = new Date(now.getTime() - 72 * 60 * 60 * 1000);
  const windowEnd = new Date(now.getTime() - 22 * 60 * 60 * 1000);

  const conditions = [
    inArray(bookings.bookingStatus, ["completed", "confirmed"]),
    eq(bookings.reviewRequestSent, false),
    gte(bookings.endTime, windowStart),
    lte(bookings.endTime, windowEnd),
  ];
  if (tenantId) conditions.push(eq(bookings.tenantId, tenantId));

  return await db
    .select()
    .from(bookings)
    .where(and(...conditions));
}

/**
 * Get completed bookings eligible for referral code (~3 days after completion).
 */
export async function getBookingsForReferralCode(tenantId?: string): Promise<Booking[]> {
  const now = new Date();
  // Window: 70-74 hours after endTime (~3 days)
  const windowStart = new Date(now.getTime() - 74 * 60 * 60 * 1000);
  const windowEnd = new Date(now.getTime() - 70 * 60 * 60 * 1000);

  const conditions = [
    inArray(bookings.bookingStatus, ["completed", "confirmed"]),
    eq(bookings.referralCodeSent, false),
    gte(bookings.endTime, windowStart),
    lte(bookings.endTime, windowEnd),
    sql`${bookings.customerEmail} IS NOT NULL AND ${bookings.customerEmail} != ''`,
  ];
  if (tenantId) conditions.push(eq(bookings.tenantId, tenantId));

  return await db
    .select()
    .from(bookings)
    .where(and(...conditions));
}

/**
 * Get completed bookings eligible for early bird offer (~7 days after completion).
 */
export async function getBookingsForEarlyBird(tenantId?: string): Promise<Booking[]> {
  const now = new Date();
  // Window: 166-170 hours after endTime (~7 days)
  const windowStart = new Date(now.getTime() - 170 * 60 * 60 * 1000);
  const windowEnd = new Date(now.getTime() - 166 * 60 * 60 * 1000);

  const conditions = [
    inArray(bookings.bookingStatus, ["completed", "confirmed"]),
    eq(bookings.earlyBirdOfferSent, false),
    gte(bookings.endTime, windowStart),
    lte(bookings.endTime, windowEnd),
    sql`${bookings.customerEmail} IS NOT NULL AND ${bookings.customerEmail} != ''`,
  ];
  if (tenantId) conditions.push(eq(bookings.tenantId, tenantId));

  return await db
    .select()
    .from(bookings)
    .where(and(...conditions));
}

/**
 * Mark a flywheel step as sent on a booking.
 */
export async function markFlywheelStepSent(
  id: string,
  step: "reviewRequestSent" | "referralCodeSent" | "earlyBirdOfferSent"
): Promise<void> {
  await db
    .update(bookings)
    .set({ [step]: true })
    .where(eq(bookings.id, id));
}

// ===== SOCIAL PROOF =====

export async function getRecentSocialProofBookings(tenantId?: string): Promise<SocialProofBooking[]> {
  const now = new Date();
  const conditions = [
    eq(bookings.bookingStatus, "confirmed"),
    gte(bookings.bookingDate, now),
  ];
  if (tenantId) conditions.push(eq(bookings.tenantId, tenantId));

  const rows = await db
    .select({
      customerName: bookings.customerName,
      customerNationality: bookings.customerNationality,
      bookingDate: bookings.bookingDate,
      startTime: bookings.startTime,
      numberOfPeople: bookings.numberOfPeople,
      totalHours: bookings.totalHours,
      boatId: bookings.boatId,
      boatName: boats.name,
      createdAt: bookings.createdAt,
    })
    .from(bookings)
    .innerJoin(boats, eq(bookings.boatId, boats.id))
    .where(and(...conditions))
    .orderBy(desc(bookings.createdAt))
    .limit(20);

  return rows;
}
