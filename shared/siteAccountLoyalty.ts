/**
 * Loyalty credit for site accounts: +5 % per completed paid rental, redeemable in any amount,
 * no expiry, capped at 25 % of accumulated balance (owner decision 2026-12-13).
 * Derived, not stored: earned comes from the CRM rental count, spent from site_account_redemptions.
 */
export const LOYALTY_PERCENT_PER_RENTAL = 5;
export const LOYALTY_MAX_BALANCE = 25;

export interface LoyaltyBalance {
  earned: number;
  redeemed: number;
  /** What can be redeemed right now (earned - redeemed, never above the cap). */
  available: number;
}

export function computeLoyaltyBalance(eligibleRentals: number, redeemedPercent: number): LoyaltyBalance {
  const earned = Math.max(0, Math.floor(eligibleRentals)) * LOYALTY_PERCENT_PER_RENTAL;
  const redeemed = Math.max(0, Math.floor(redeemedPercent));
  return {
    earned,
    redeemed,
    available: Math.min(LOYALTY_MAX_BALANCE, Math.max(0, earned - redeemed)),
  };
}

export function isValidRedemption(percent: unknown, available: number): percent is number {
  return Number.isInteger(percent) && (percent as number) >= 1 && (percent as number) <= available;
}
