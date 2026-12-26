import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";

// Vite sets BASE_URL to "/" in tests.
vi.hoisted(() => {
  process.env.BASE_URL = "https://www.costabravarentaboat.com";
});

const getDailyBookings = vi.fn();
vi.mock("../../storage/index.js", () => ({
  storage: { getDailyBookings: (...a: unknown[]) => getDailyBookings(...a), getAllBoats: async () => [], loadActiveOverridesForRange: async () => [] },
}));
vi.mock("../../lib/logger.js", () => ({ logger: { info: vi.fn(), warn: vi.fn(), error: vi.fn(), debug: vi.fn() } }));
vi.mock("../../routes/availability.js", async (orig) => orig());
vi.mock("../../seoInjector.js", () => ({
  getFaqItems: async () => [
    { question: "Is fuel included?", answer: "No, it is paid apart." },
    { question: "Do I need a licence?", answer: "Yes, the LN." },
  ],
}));

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { InMemoryTransport } from "@modelcontextprotocol/sdk/inMemory.js";
import { registerPublicTools, mcpSource } from "./tools";

async function connect(userAgent: string | null = null) {
  const server = new McpServer({ name: "t", version: "1" });
  registerPublicTools(server, { ip: null, userAgent });
  const client = new Client({ name: "t", version: "1" });
  const [a, b] = InMemoryTransport.createLinkedPair();
  await Promise.all([server.connect(a), client.connect(b)]);
  return async (name: string, args: Record<string, unknown> = {}) => {
    const r = (await client.callTool({ name, arguments: args })) as { isError?: boolean; content: Array<{ text: string }> };
    return { isError: !!r.isError, text: r.content[0].text, list: () => client.listTools() };
  };
}
const DATE = "2027-07-20";

beforeEach(() => {
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(new Date("2027-05-01T10:00:00Z"));
  getDailyBookings.mockReset().mockResolvedValue([]);
});
afterEach(() => {
  vi.useRealTimers();
});

describe("public MCP tools", () => {
  it("every tool has a title and read-only annotations, as both directories require", async () => {
    const { list } = await (await connect())("get_glossary");
    const { tools } = await list();
    expect(tools).toHaveLength(9);
    for (const t of tools) {
      expect(t.title, t.name).toBeTruthy();
      expect(t.annotations, t.name).toMatchObject({ readOnlyHint: true, destructiveHint: false, openWorldHint: false });
    }
    expect(tools.map((t) => t.name)).not.toContain("request_booking_hold");
  });

  it("check_availability offers only departures long enough to sell", async () => {
    getDailyBookings.mockResolvedValue([{ startTime: new Date(`${DATE}T10:00:00Z`), endTime: new Date(`${DATE}T18:00:00Z`) }]); // 12-20 Madrid
    const r = JSON.parse((await (await connect())("check_availability", { boatId: "pacific-craft-625", date: DATE })).text);
    expect(r.freeDepartures).toEqual([{ time: "09:00", maxHours: 2 }, { time: "09:30", maxHours: 2 }]);
    expect(getDailyBookings.mock.calls[0][3]).toBe(true);
  });

  it("check_availability says it failed, never 'free', when the CRM is down", async () => {
    getDailyBookings.mockRejectedValue(new Error("503"));
    const r = await (await connect())("check_availability", { boatId: "pacific-craft-625", date: DATE });
    expect(r.isError).toBe(true);
    expect(r.text).not.toContain("freeDepartures");
  });

  it("get_booking_link points to the real, prefilled form with attribution", async () => {
    const call = await connect("openai-mcp/1.0");
    const r = JSON.parse((await call("get_booking_link", { boatId: "pacific-craft-625", date: DATE, time: "10:00", duration: "4h", lang: "fr" })).text);
    const u = new URL(r.bookingUrl);
    expect(u.pathname).toBe("/fr/booking");
    expect(Object.fromEntries(u.searchParams)).toEqual({
      boat: "pacific-craft-625", date: DATE, time: "10:00", duration: "4h", utm_source: "chatgpt.com", utm_medium: "mcp",
    });
    expect((await call("get_booking_link", { boatId: "nope", date: DATE })).isError).toBe(true);
  });

  it("get_faq finds by words", async () => {
    const r = JSON.parse((await (await connect())("get_faq", { query: "do I need a license or licence" })).text);
    expect(r.results[0].question).toContain("licence");
  });

  it("names the client", () => {
    expect(mcpSource("Claude-User")).toBe("claude.ai");
    expect(mcpSource(null)).toBe("mcp");
  });
});
