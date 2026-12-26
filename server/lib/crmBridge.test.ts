import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";

vi.mock("./logger", () => ({ logger: { info: vi.fn(), warn: vi.fn(), error: vi.fn(), debug: vi.fn() } }));

import { fetchCrmMerchStock, pushCrmMerchSale } from "./crmDamarMerch";
import { fetchCrmReferralCode, isCrmReferralCode, matchAttributedBookings } from "./crmDamarStats";
import { logger } from "./logger";

const fetchMock = vi.fn();
const ok = (body: unknown) => ({ ok: true, status: 200, json: async () => body });
const sent = (i = 0) => JSON.parse(fetchMock.mock.calls[i][1].body);

beforeEach(() => {
  vi.clearAllMocks();
  vi.stubGlobal("fetch", fetchMock.mockReset());
  vi.stubEnv("CLUB_SSO_URL", "https://crm.test");
  vi.stubEnv("CLUB_SSO_KEY", "bridge");
  vi.stubEnv("CRM_API_KEY", "api");
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

describe("shop stock", () => {
  it("maps articles to SKUs; an inactive one is 0 and an unknown one is left alone", async () => {
    fetchMock.mockResolvedValue(ok({
      articulos: [
        { nombre: "Camiseta Oversize Boxy AM", talla: "S", activo: true, stock: 10 },
        { nombre: "Bolsa Mountain RB", talla: "Única", activo: false, stock: 137 },
      ],
    }));
    const stock = await fetchCrmMerchStock();
    expect(stock?.get("tee-butter-S")).toBe(10);
    expect(stock?.get("tote-royal")).toBe(0);
    expect(stock?.has("tee-navy-S")).toBe(false);
  });
  it("is null, never zeros, when the CRM fails", async () => {
    fetchMock.mockResolvedValue({ ok: false, status: 500 });
    expect(await fetchCrmMerchStock()).toBeNull();
  });
});

describe("online sale", () => {
  const line = { sku: "tee-navy-XL", quantity: 2, unitPriceCents: 2500 };
  it("retries with the same order reference", async () => {
    vi.useFakeTimers();
    fetchMock.mockResolvedValueOnce({ ok: false, status: 502 }).mockResolvedValueOnce(ok({ sinArticulo: [] }));
    const done = pushCrmMerchSale([line], "CB-1");
    await vi.runAllTimersAsync();
    await done;
    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(sent(1)).toEqual({ pedido: "CB-1", lineas: [{ nombre: "Camiseta Oversize Boxy DN", talla: "XL", cantidad: 2, precio: 25 }] });
  });
  it("logs and does not throw when it never gets through", async () => {
    vi.useFakeTimers();
    fetchMock.mockRejectedValue(new Error("down"));
    const done = pushCrmMerchSale([line], "CB-2");
    await vi.runAllTimersAsync();
    await expect(done).resolves.toBeUndefined();
    expect(logger.error).toHaveBeenCalledTimes(1);
  });
});

describe("referral codes", () => {
  it("tells an unknown code from a CRM failure", async () => {
    fetchMock.mockResolvedValueOnce(ok({ existe: false }));
    expect(await isCrmReferralCode("nope1")).toBe(false);
    fetchMock.mockResolvedValueOnce({ ok: false, status: 500 });
    expect(await isCrmReferralCode("nope2")).toBeNull();
  });
  it("asks the live CRM with its own key; 404 is final, anything else is retried later", async () => {
    fetchMock.mockResolvedValueOnce({ ok: false, status: 404 }).mockResolvedValueOnce({ ok: false, status: 500 });
    expect(await fetchCrmReferralCode("a@b.test", null)).toBe("not_found");
    expect(fetchMock.mock.calls[0][0]).toBe("https://crm.test/api/referral-code/lookup");
    expect(fetchMock.mock.calls[0][1].headers["x-api-key"]).toBe("api");
    expect(await fetchCrmReferralCode("a@b.test", null)).toBeNull();
  });
});

describe("matchAttributedBookings", () => {
  const lead = (inquiryId: string, day: string) => ({ inquiryId, createdAt: new Date(`${day}T10:00:00Z`), email: "Ana@b.test", phone9: null });
  const booking = { id: 1, fecha: "2026-08-10", total: 300, barco: "Mingolla Brava", alta: "2025-01-01", correo: "ana@b.test", telefono: null };
  it("credits a booking once, to the first lead, and not to a lead after the trip", async () => {
    fetchMock.mockResolvedValue(ok({ reservas: [booking] }));
    expect((await matchAttributedBookings([lead("a", "2026-08-01"), lead("b", "2026-08-05")])).map((m) => m.inquiryId)).toEqual(["a"]);
    expect(await matchAttributedBookings([lead("late", "2026-08-11")])).toEqual([]);
  });
  it("throws when the CRM fails instead of reporting no bookings", async () => {
    fetchMock.mockResolvedValue({ ok: false, status: 500 });
    await expect(matchAttributedBookings([lead("a", "2026-08-01")])).rejects.toThrow("500");
  });
});
