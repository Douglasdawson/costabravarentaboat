import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";

vi.mock("./logger", () => ({ logger: { info: vi.fn(), warn: vi.fn(), error: vi.fn(), debug: vi.fn() } }));

import { getAccountRentals, toAccountRental, type CrmRental } from "./siteAccountRentals";

const row = (over: Partial<CrmRental> = {}): CrmRental => ({
  id: 1, barco: "Mingolla Brava", fecha: "2027-06-01", hora: "10:00", minutos: 240, personas: 4, total: 300,
  pagado: true, cancelado: false, noShow: false, ...over,
});
const TODAY = "2027-07-01";

describe("toAccountRental", () => {
  it("a past paid rental is completed and earns credit; minutes become hours", () => {
    expect(toAccountRental(row(), TODAY)).toMatchObject({ status: "completed", earnsCredit: true, durationHours: 4 });
  });
  it.each([
    ["today", { fecha: TODAY }, "upcoming"],
    ["unpaid", { pagado: false }, "pending"],
    ["cancelled", { cancelado: true }, "cancelled"],
    ["no-show", { noShow: true }, "cancelled"],
    ["free club outing", { total: 0 }, "completed"],
  ] as const)("%s earns nothing", (_n, over, status) => {
    expect(toAccountRental(row(over), TODAY)).toMatchObject({ status, earnsCredit: false });
  });
});

describe("getAccountRentals", () => {
  const fetchMock = vi.fn();
  beforeEach(() => {
    vi.stubGlobal("fetch", fetchMock.mockReset());
    vi.stubEnv("CLUB_SSO_URL", "https://crm.test/");
    vi.stubEnv("CLUB_SSO_KEY", "k");
  });
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
  });

  it("asks the CRM with the key and counts the credit", async () => {
    fetchMock.mockResolvedValue({ ok: true, json: async () => ({ alquileres: [row({ fecha: "2020-01-01" }), row({ total: 0 })] }) });
    expect((await getAccountRentals("a@b.test"))?.eligibleCount).toBe(1);
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("https://crm.test/api/cuenta/alquileres-web");
    expect(init.headers["x-api-key"]).toBe("k");
  });
  it("is null, never an empty history, when the CRM fails or is not configured", async () => {
    fetchMock.mockResolvedValue({ ok: false, status: 500 });
    expect(await getAccountRentals("a@b.test")).toBeNull();
    vi.stubEnv("CLUB_SSO_KEY", "");
    expect(await getAccountRentals("a@b.test")).toBeNull();
  });
});
