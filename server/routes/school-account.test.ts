import { describe, expect, it, vi } from "vitest";
import request from "supertest";
import { createTestApp } from "../test/setup";

vi.mock("../db", () => ({ db: {} }));
vi.mock("../storage", () => ({ storage: { getAllBoats: vi.fn(async () => []) } }));

import { dayPrices, freeDepartures, registerSchoolAccountRoutes, requestStatus } from "./school-account";

describe("freeDepartures", () => {
  it("offers every half hour of an empty day that fits the minimum", () => {
    const all = freeDepartures([], 2);
    expect(all[0]).toEqual({ hora: "09:00", max: 8 });
    expect(all[1].hora).toBe("09:30");
    expect(all.at(-1)).toEqual({ hora: "18:00", max: 2 });
  });
  it("keeps 30 minutes free on both sides of a rental", () => {
    const d = freeDepartures([{ start: 12, end: 16 }], 1);
    expect(d.find((x) => x.hora === "09:30")?.max).toBe(2); // back at 11:30
    expect(d.find((x) => x.hora === "10:00")?.max).toBe(1);
    expect(d.filter((x) => x.hora >= "11:00")[0]).toEqual({ hora: "16:30", max: 3 });
  });
  it("leaves no departures when the day is full", () => {
    expect(freeDepartures([{ start: 9, end: 20 }], 1)).toEqual([]);
  });
});

describe("dayPrices", () => {
  it("drops the 1h rental of licensed boats in August", () => {
    expect(dayPrices("mingolla-brava-19", "2027-08-10")[1]).toBeUndefined();
    expect(dayPrices("mingolla-brava-19", "2027-08-10")[2]).toBeGreaterThan(0);
  });
});

describe("requestStatus", () => {
  const q = { boatId: "mingolla-brava-19", bookingDate: "2027-06-12", status: "pending" };
  const r = (status: "upcoming" | "pending" | "cancelled", date = q.bookingDate, boat = "Mingolla Brava") => ({ boat, date, status });
  it("follows the CRM rental when there is one", () => {
    expect(requestStatus(q, [r("upcoming")])).toBe("confirmada");
    expect(requestStatus(q, [r("pending")])).toBe("en_curso");
    expect(requestStatus(q, [r("cancelled")])).toBe("cancelada");
  });
  it("ignores other days and other boats", () => {
    expect(requestStatus(q, [r("upcoming", "2027-06-13"), r("upcoming", q.bookingDate, "Trimarchi 57S")])).toBe("pedida");
  });
  it("falls back to what staff set on the inquiry", () => {
    expect(requestStatus({ ...q, status: "lost" }, [])).toBe("no_disponible");
    expect(requestStatus({ ...q, status: "converted" }, [])).toBe("confirmada");
  });
});

describe("auth", () => {
  it("needs the shared key, and never opens when it is not configured", async () => {
    const app = createTestApp();
    registerSchoolAccountRoutes(app);
    delete process.env.CRM_API_KEY;
    await request(app).get("/api/crm/cuenta/barcos").set("x-api-key", "").expect(401);
    process.env.CRM_API_KEY = "clave-de-prueba";
    await request(app).get("/api/crm/cuenta/barcos").set("x-api-key", "otra").expect(401);
    await request(app).get("/api/crm/cuenta/barcos").set("x-api-key", "clave-de-prueba").expect(200);
    delete process.env.CRM_API_KEY;
  });
});
