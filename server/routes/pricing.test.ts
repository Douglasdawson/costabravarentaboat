import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import request from "supertest";
import { createTestApp } from "../test/setup";
import { COVERAGE_PRICES_FALLBACK, type PricingOverrideRule } from "@shared/pricing";

vi.mock("../storage", () => ({
  storage: {
    loadActiveOverridesForRange: vi.fn(),
  },
}));
vi.mock("../lib/logger", () => ({
  logger: { info: vi.fn(), warn: vi.fn(), error: vi.fn(), debug: vi.fn() },
}));

import { clearCrmAvailabilityCache } from "../lib/crmDamarAvailability";
import { registerPricingRoutes } from "./pricing";
import { storage } from "../storage";

const mockedStorage = vi.mocked(storage);

describe("GET /api/pricing/calendar", () => {
  let app: ReturnType<typeof createTestApp>;

  beforeEach(() => {
    vi.clearAllMocks();
    app = createTestApp();
    registerPricingRoutes(app);
  });

  it("returns base prices for every day in range when no overrides apply", async () => {
    mockedStorage.loadActiveOverridesForRange.mockResolvedValue([]);

    const res = await request(app)
      .get("/api/pricing/calendar")
      .query({ from: "2026-08-04", to: "2026-08-06", boatId: "solar-450", duration: "2h" })
      .expect(200);

    expect(res.body.boatId).toBe("solar-450");
    expect(res.body.duration).toBe("2h");
    expect(res.body.days).toHaveLength(3);
    res.body.days.forEach((d: { hasOverride: boolean; basePrice: number; finalPrice: number }) => {
      expect(d.hasOverride).toBe(false);
      expect(d.basePrice).toBe(d.finalPrice);
    });
  });

  it("marks days with override and returns adjusted finalPrice", async () => {
    const rule: PricingOverrideRule = {
      id: "ov-1",
      boatId: null,
      dateStart: "2026-08-01",
      dateEnd: "2026-08-17",
      weekdayFilter: null,
      direction: "surcharge",
      adjustmentType: "multiplier",
      adjustmentValue: 0.25,
      priority: 10,
      label: "Pico agosto 2026",
      isActive: true,
      createdAt: new Date("2026-04-26T00:00:00Z"),
    };
    mockedStorage.loadActiveOverridesForRange.mockResolvedValue([rule]);

    const res = await request(app)
      .get("/api/pricing/calendar")
      .query({ from: "2026-08-05", to: "2026-08-07", boatId: "solar-450", duration: "2h" })
      .expect(200);

    expect(res.body.days).toHaveLength(3);
    const day1 = res.body.days[0];
    expect(day1.hasOverride).toBe(true);
    expect(day1.overrideLabel).toBe("Pico agosto 2026");
    // ALTA 2h Solar 450 = 175€ base (subida +5% del 2026-08-05), +25% = 200
    expect(day1.basePrice).toBe(175);
    expect(day1.finalPrice).toBe(220);
  });

  it("rejects malformed date params", async () => {
    await request(app)
      .get("/api/pricing/calendar")
      .query({ from: "bad", to: "2026-08-07", boatId: "solar-450", duration: "2h" })
      .expect(400);
  });

  it("rejects invalid duration enum", async () => {
    await request(app)
      .get("/api/pricing/calendar")
      .query({ from: "2026-08-05", to: "2026-08-07", boatId: "solar-450", duration: "5h" })
      .expect(400);
  });

  it("rejects when range is too large", async () => {
    await request(app)
      .get("/api/pricing/calendar")
      .query({ from: "2026-04-01", to: "2026-12-31", boatId: "solar-450", duration: "2h" })
      .expect(400);
  });

  it("rejects when to < from", async () => {
    await request(app)
      .get("/api/pricing/calendar")
      .query({ from: "2026-08-10", to: "2026-08-05", boatId: "solar-450", duration: "2h" })
      .expect(400);
  });

  it("sets cache-control header", async () => {
    mockedStorage.loadActiveOverridesForRange.mockResolvedValue([]);
    const res = await request(app)
      .get("/api/pricing/calendar")
      .query({ from: "2026-08-04", to: "2026-08-04", boatId: "solar-450", duration: "2h" })
      .expect(200);
    expect(res.headers["cache-control"]).toContain("max-age=300");
  });
});

describe("GET /api/coverage-prices", () => {
  let app: ReturnType<typeof createTestApp>;
  const fetchMock = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    clearCrmAvailabilityCache();
    vi.stubGlobal("fetch", fetchMock.mockReset());
    app = createTestApp();
    registerPricingRoutes(app);
  });

  afterEach(() => vi.unstubAllGlobals());

  it("serves the fallback prices when the CRM is down", async () => {
    fetchMock.mockResolvedValue({ ok: false, status: 503 });
    const res = await request(app).get("/api/coverage-prices").expect(200);
    // The wizard prices the coverages off this payload: a missing field would
    // silently charge 0€.
    expect(res.body).toEqual(COVERAGE_PRICES_FALLBACK);
  });

  it("uses the CRM prices, but never a 0 (coverages hidden there)", async () => {
    fetchMock.mockResolvedValue({
      ok: true,
      json: async () => ({
        barcos: [{ requiereLicencia: true, deposito: 500 }, { requiereLicencia: true, deposito: 600 }, { requiereLicencia: false, deposito: 210 }],
        coberturas: { garantiaMeteoPrecio: 12, fianzaReducida: { sl: { precio: 0, importe: 0 }, cl: { precio: 31, importe: 301 } } },
      }),
    });
    const res = await request(app).get("/api/coverage-prices").expect(200);
    expect(res.body).toEqual({
      ...COVERAGE_PRICES_FALLBACK,
      weatherPrice: 12, depositPriceCL: 31, depositAmountCL: 301, depositStandardCL: "500-600€", depositStandardSL: "210€",
    });
  });
});
