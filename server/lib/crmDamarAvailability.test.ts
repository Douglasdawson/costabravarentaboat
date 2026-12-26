import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";

vi.mock("./logger", () => ({
  logger: { info: vi.fn(), warn: vi.fn(), error: vi.fn(), debug: vi.fn() },
}));

import {
  busyFromFreeDepartures,
  clearCrmAvailabilityCache,
  fetchCrmBusyIntervals,
  getCrmDamarBusyIntervals,
  CRM_BOAT_NAMES_BY_PUBLIC_ID,
  CRM_FLEET_UNITS,
  intervalsCoveredAtLeast,
} from "./crmDamarAvailability";
import { logger } from "./logger";

const DAY = "2027-07-20";
const at = new Date(2027, 6, 20);
const half = (from: number, to: number) => {
  const out: string[] = [];
  for (let m = from * 60; m <= to * 60; m += 30) out.push(`${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`);
  return out;
};

let state: Record<string, string>;
let huecos: Record<string, Record<string, string[]>>;
const fetchMock = vi.fn();
const json = (body: unknown) => ({ ok: true, status: 200, json: async () => body });

beforeEach(() => {
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(new Date("2027-05-01T10:00:00Z"));
  clearCrmAvailabilityCache();
  state = { "5": "libre", "11": "libre", "6": "libre" };
  huecos = {};
  fetchMock.mockReset().mockImplementation(async (url: string) => {
    if (url.endsWith("/catalogo")) {
      return json({
        motor: { horaInicio: "10:00", horaFin: "19:00" },
        barcos: [{ id: 5, nombre: "Solar Mercury" }, { id: 11, nombre: "Solar Yamaha" }, { id: 6, nombre: "Mingolla Brava" }],
      });
    }
    if (url.includes("/calendario")) {
      return json({ dias: { [DAY]: { barcos: Object.fromEntries(Object.entries(state).map(([k, estado]) => [k, { estado }])) } } });
    }
    return json({ huecos: huecos[new URL(url).searchParams.get("barco")!] });
  });
  vi.stubGlobal("fetch", fetchMock);
});

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

const iso = (r: Array<{ start: Date; end: Date }>) => r.map((i) => [i.start.toISOString(), i.end.toISOString()]);

describe("busyFromFreeDepartures", () => {
  it("recovers a rental in the middle of the day", () => {
    // 12:00-15:00 taken
    expect(busyFromFreeDepartures({ "120": ["10:00", ...half(15, 17)] }, "10:00", "19:00")).toEqual([{ from: 720, to: 900 }]);
  });
  it("reaches our wider opening and closing hours", () => {
    expect(busyFromFreeDepartures({ "120": half(14, 17) }, "10:00", "19:00")).toEqual([{ from: 540, to: 840 }]);
    expect(busyFromFreeDepartures({ "120": [] }, "10:00", "19:00")).toEqual([{ from: 540, to: 1200 }]);
  });
  it("is empty on a free day", () => {
    expect(busyFromFreeDepartures({ "120": half(10, 17), "480": ["10:00"] }, "10:00", "19:00")).toEqual([]);
  });
});

describe("CRM busy intervals", () => {
  it("a free day blocks nothing and needs no detail call", async () => {
    expect(await fetchCrmBusyIntervals(["Mingolla Brava"], at, at)).toEqual([]);
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it("turns a partly booked day into the right UTC instants (CEST)", async () => {
    state["6"] = "parcial";
    huecos["6"] = { "120": half(14, 17) };
    expect(iso(await fetchCrmBusyIntervals(["Mingolla Brava"], at, at))).toEqual([["2027-07-20T07:00:00.000Z", "2027-07-20T12:00:00.000Z"]]);
  });

  it("a full day blocks the whole opening", async () => {
    state["6"] = "lleno";
    expect(iso(await fetchCrmBusyIntervals(["Mingolla Brava"], at, at))).toEqual([["2027-07-20T07:00:00.000Z", "2027-07-20T18:00:00.000Z"]]);
  });

  it("two interchangeable hulls: one full leaves the other", async () => {
    state["5"] = "lleno";
    expect(await fetchCrmBusyIntervals(["Solar Mercury", "Solar Yamaha"], at, at, 2)).toEqual([]);
    clearCrmAvailabilityCache();
    state["11"] = "lleno";
    expect(await fetchCrmBusyIntervals(["Solar Mercury", "Solar Yamaha"], at, at, 2)).toHaveLength(1);
  });

  it("asks nothing for past or off-season days", async () => {
    expect(await fetchCrmBusyIntervals(["Mingolla Brava"], new Date(2027, 3, 10), new Date(2027, 3, 11))).toEqual([]);
    expect(await fetchCrmBusyIntervals(["Mingolla Brava"], new Date(2027, 11, 1), new Date(2027, 11, 31))).toEqual([]);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("CRM down: strict throws, the public calendar keeps working", async () => {
    fetchMock.mockResolvedValue({ ok: false, status: 503 });
    await expect(fetchCrmBusyIntervals(["Mingolla Brava"], at, at)).rejects.toThrow("503");
    expect(await getCrmDamarBusyIntervals(["Mingolla Brava"], at, at)).toEqual([]);
    expect(logger.warn).toHaveBeenCalled();
  });

  it("CRM down after a good read: serves the last known answer, not 'free'", async () => {
    state["6"] = "lleno";
    await fetchCrmBusyIntervals(["Mingolla Brava"], at, at);
    fetchMock.mockResolvedValue({ ok: false, status: 429 });
    vi.setSystemTime(new Date("2027-05-01T13:00:00Z"));
    expect(await fetchCrmBusyIntervals(["Mingolla Brava"], at, at)).toHaveLength(1);
  });

  it("month view: a failed detail keeps the full days; the day view fails", async () => {
    state["6"] = "lleno";
    state["5"] = "parcial"; // no huecos stubbed: its detail call fails
    const month = await fetchCrmBusyIntervals(["Solar Mercury", "Mingolla Brava"], new Date(2027, 6, 1), new Date(2027, 6, 20));
    expect(month.some((i) => i.start.toISOString() === "2027-07-20T07:00:00.000Z")).toBe(true);
    await expect(fetchCrmBusyIntervals(["Solar Mercury"], at, at)).rejects.toThrow();
  });

  it("a renamed boat fails instead of reading as free", async () => {
    await expect(fetchCrmBusyIntervals(["Barco Renombrado"], at, at)).rejects.toThrow("Barco Renombrado");
  });
});

describe("CRM_BOAT_NAMES_BY_PUBLIC_ID", () => {
  // These are the names in the CRM's PRODUCTION catalog (SELECT nombre FROM barcos).
  // The first version of this map used the CRM's DEV names — five of eight matched nothing
  // in production, and a name that matches nothing reads as "everything free". Guard the
  // exact strings: a typo here is invisible in the UI, it just shows a free calendar.
  it("maps public boat ids to the PRODUCTION CRM boat names", () => {
    expect(CRM_BOAT_NAMES_BY_PUBLIC_ID["astec-480"]).toEqual(["Astec 480"]);
    expect(CRM_BOAT_NAMES_BY_PUBLIC_ID["remus-450"]).toEqual(["Remus 450"]);
    expect(CRM_BOAT_NAMES_BY_PUBLIC_ID["remus-450-ii"]).toEqual(["REMUS (2) 450"]);
    expect(CRM_BOAT_NAMES_BY_PUBLIC_ID["pacific-craft-625"]).toEqual(["Pacific Craft 625 Open", "Fuegos Blanes"]);
    expect(CRM_BOAT_NAMES_BY_PUBLIC_ID["mingolla-brava-19"]).toEqual(["Mingolla Brava"]);
    expect(CRM_BOAT_NAMES_BY_PUBLIC_ID["trimarchi-57s"]).toEqual(["Trimarchi 57S"]);
    expect(CRM_BOAT_NAMES_BY_PUBLIC_ID["excursion-privada"]).toEqual(["Excursión Privada"]);
  });

  it("sells Solar 450 as two interchangeable hulls", () => {
    expect(CRM_BOAT_NAMES_BY_PUBLIC_ID["solar-450"]).toEqual(["Solar Mercury", "Solar Yamaha"]);
    expect(CRM_FLEET_UNITS["solar-450"]).toBe(2);
  });

  it("leaves the jet skis unmapped (the owner books them outside the CRM)", () => {
    expect(CRM_BOAT_NAMES_BY_PUBLIC_ID["jetski-circuito"]).toBeUndefined();
    expect(CRM_BOAT_NAMES_BY_PUBLIC_ID["jetski-excursion-monitor"]).toBeUndefined();
  });
});

describe("intervalsCoveredAtLeast", () => {
  const iv = (from: string, to: string) => ({ start: new Date(from), end: new Date(to) });

  it("units=1: every booking blocks (aliases of one hull)", () => {
    const one = [iv("2026-07-19T08:00:00Z", "2026-07-19T12:00:00Z")];
    expect(intervalsCoveredAtLeast(one, 1)).toEqual(one);
  });

  it("units=2: one booking leaves the other hull free → nothing blocked", () => {
    const one = [iv("2026-07-19T08:00:00Z", "2026-07-19T12:00:00Z")];
    expect(intervalsCoveredAtLeast(one, 2)).toEqual([]);
  });

  it("units=2: blocks only the stretch where BOTH hulls are out", () => {
    const two = [
      iv("2026-07-19T08:00:00Z", "2026-07-19T12:00:00Z"),
      iv("2026-07-19T10:00:00Z", "2026-07-19T14:00:00Z"),
    ];
    // Both busy only between 10:00 and 12:00; 08-10 and 12-14 still have a free boat.
    expect(intervalsCoveredAtLeast(two, 2)).toEqual([
      iv("2026-07-19T10:00:00Z", "2026-07-19T12:00:00Z"),
    ]);
  });

  it("units=2: back-to-back bookings are not an overlap", () => {
    const backToBack = [
      iv("2026-07-19T08:00:00Z", "2026-07-19T12:00:00Z"),
      iv("2026-07-19T12:00:00Z", "2026-07-19T16:00:00Z"),
    ];
    expect(intervalsCoveredAtLeast(backToBack, 2)).toEqual([]);
  });

  it("units=2: two bookings on different days never overlap", () => {
    const apart = [
      iv("2026-07-19T08:00:00Z", "2026-07-19T12:00:00Z"),
      iv("2026-07-20T08:00:00Z", "2026-07-20T12:00:00Z"),
    ];
    expect(intervalsCoveredAtLeast(apart, 2)).toEqual([]);
  });
});
