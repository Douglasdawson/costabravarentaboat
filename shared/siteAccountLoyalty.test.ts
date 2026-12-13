import { describe, expect, it } from "vitest";
import { computeLoyaltyBalance, isValidRedemption } from "./siteAccountLoyalty";

describe("site account loyalty", () => {
  it("earns 5% per eligible rental", () => {
    expect(computeLoyaltyBalance(0, 0).available).toBe(0);
    expect(computeLoyaltyBalance(3, 0)).toEqual({ earned: 15, redeemed: 0, available: 15 });
  });

  it("caps the redeemable balance at 25% and keeps the surplus for later", () => {
    expect(computeLoyaltyBalance(8, 0).available).toBe(25);
    expect(computeLoyaltyBalance(8, 25).available).toBe(15);
  });

  it("never goes negative", () => {
    expect(computeLoyaltyBalance(1, 20).available).toBe(0);
  });

  it("validates a partial redemption", () => {
    expect(isValidRedemption(10, 15)).toBe(true);
    expect(isValidRedemption(16, 15)).toBe(false);
    expect(isValidRedemption(0, 15)).toBe(false);
    expect(isValidRedemption(2.5, 15)).toBe(false);
    expect(isValidRedemption("5", 15)).toBe(false);
  });
});
