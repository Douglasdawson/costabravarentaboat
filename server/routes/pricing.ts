import type { Express } from "express";
import { z } from "zod";
import { storage } from "../storage";
import {
  calculatePricingBreakdown,
  COVERAGE_PRICES_FALLBACK,
  type CoveragePrices,
  type Duration,
} from "@shared/pricing";
import { crmGet } from "../lib/crmDamarAvailability";
import { logger } from "../lib/logger";

const VALID_DURATIONS: Duration[] = ["1h", "2h", "3h", "4h", "6h", "8h"];

// Coverage prices are owned by the CRM so the owner edits them in one place. Read from its public
// catalogue, cached; any failure yields the shared fallback: the wizard must never wait on the CRM.
const COVERAGE_TTL_MS = 5 * 60 * 1000;

interface CrmCoverages {
  barcos: Array<{ requiereLicencia: boolean; deposito: number }>;
  coberturas: {
    garantiaMeteoPrecio: number;
    fianzaReducida: Record<"sl" | "cl", { precio: number; importe: number }>;
  };
}

async function getCoveragePrices(): Promise<CoveragePrices> {
  const data: CoveragePrices = { ...COVERAGE_PRICES_FALLBACK };
  try {
    const { barcos, coberturas } = await crmGet<CrmCoverages>("/catalogo", COVERAGE_TTL_MS);
    const { sl, cl } = coberturas.fianzaReducida;
    // The catalogue sends zeros when the coverages are hidden there: that is not a price of 0.
    if (coberturas.garantiaMeteoPrecio > 0) data.weatherPrice = coberturas.garantiaMeteoPrecio;
    if (sl.precio > 0) data.depositPriceSL = sl.precio;
    if (sl.importe > 0) data.depositAmountSL = sl.importe;
    if (cl.precio > 0) data.depositPriceCL = cl.precio;
    if (cl.importe > 0) data.depositAmountCL = cl.importe;

    // Standard deposit from the CRM fleet, not from shared/boatData.ts: the customer must
    // see the deposit they will sign for.
    for (const licensed of [true, false]) {
      const deposits = barcos.filter((b) => b.requiereLicencia === licensed && b.deposito > 0).map((b) => b.deposito);
      if (deposits.length === 0) continue;
      const min = Math.min(...deposits);
      const max = Math.max(...deposits);
      data[licensed ? "depositStandardCL" : "depositStandardSL"] = min === max ? `${min}€` : `${min}-${max}€`;
    }
  } catch (error) {
    logger.warn("[pricing] coverage prices error", { error: error instanceof Error ? error.message : String(error) });
  }
  return data;
}

const calendarQuerySchema = z.object({
  from: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "from debe ser YYYY-MM-DD"),
  to: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "to debe ser YYYY-MM-DD"),
  boatId: z.string().min(1, "boatId requerido"),
  duration: z.enum(["1h", "2h", "3h", "4h", "6h", "8h"]),
});

const MAX_RANGE_DAYS = 120; // sensible cap to avoid huge responses

export function registerPricingRoutes(app: Express) {
  app.get("/api/coverage-prices", async (_req, res) => {
    res.json(await getCoveragePrices());
  });

  app.get("/api/pricing/calendar", async (req, res) => {
    try {
      const validation = calendarQuerySchema.safeParse(req.query);
      if (!validation.success) {
        return res.status(400).json({
          message: "Parámetros inválidos",
          errors: validation.error.flatten().fieldErrors,
        });
      }
      const { from, to, boatId, duration } = validation.data;

      const fromDate = new Date(`${from}T00:00:00Z`);
      const toDate = new Date(`${to}T00:00:00Z`);
      if (toDate < fromDate) {
        return res.status(400).json({ message: "to debe ser igual o posterior a from" });
      }
      const rangeDays = Math.floor((toDate.getTime() - fromDate.getTime()) / 86400000) + 1;
      if (rangeDays > MAX_RANGE_DAYS) {
        return res.status(400).json({
          message: `Rango demasiado grande (${rangeDays} días). Máximo permitido: ${MAX_RANGE_DAYS}.`,
        });
      }

      // Load all overrides that overlap [from, to] for this boat (single query)
      const overrides = await storage.loadActiveOverridesForRange(from, to, boatId);

      const days: Array<{
        date: string;
        basePrice: number;
        finalPrice: number;
        hasOverride: boolean;
        overrideLabel?: string;
      }> = [];

      for (let i = 0; i < rangeDays; i++) {
        const day = new Date(fromDate.getTime() + i * 86400000);
        const dateStr = day.toISOString().slice(0, 10);
        try {
          const breakdown = calculatePricingBreakdown(boatId, day, duration as Duration, [], [], overrides);
          days.push({
            date: dateStr,
            basePrice: breakdown.basePriceBeforeOverride ?? breakdown.basePrice,
            finalPrice: breakdown.basePrice,
            hasOverride: !!breakdown.appliedOverride,
            ...(breakdown.appliedOverride ? { overrideLabel: breakdown.appliedOverride.label } : {}),
          });
        } catch {
          // Out of operational season or unknown boat → skip
        }
      }

      res.set("Cache-Control", "public, max-age=300");
      res.json({ boatId, duration, days });
    } catch (error: unknown) {
      logger.error("[Public] Error computing pricing calendar", {
        error: error instanceof Error ? error.message : String(error),
      });
      res.status(500).json({ message: "Error interno del servidor" });
    }
  });

  logger.info("[Routes] Public pricing routes registered");
}
