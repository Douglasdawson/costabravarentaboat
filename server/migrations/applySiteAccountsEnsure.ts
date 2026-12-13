/**
 * Idempotent runtime schema for customer site accounts (2026-12-13).
 *
 * - site_accounts: one row per registered customer. The email is only trusted once
 *   email_verified_at is set (link sent by mail): rental history and the jump to the sister
 *   panels are keyed by email, so an unverified address must never unlock them.
 * - site_account_redemptions: loyalty credit spent. Credit earned is derived from the CRM
 *   rental count (see shared/siteAccountLoyalty.ts), so there is no earnings table to drift.
 *
 * Same pattern as applyCampaignAdiosPedroEnsure.ts: CREATE ... IF NOT EXISTS, safe on every boot.
 */

import type { Pool } from "@neondatabase/serverless";

// Distinct advisory-lock id (must not collide with the other applyXEnsure runners).
const ADVISORY_LOCK_ID = 7731904418256005n;

export const SQL = `
CREATE TABLE IF NOT EXISTS "site_accounts" (
  "id" varchar PRIMARY KEY DEFAULT gen_random_uuid(),
  "email" text NOT NULL,
  "password_hash" text NOT NULL,
  "first_name" text NOT NULL,
  "last_name" text NOT NULL,
  "phone_prefix" text NOT NULL,
  "phone" text NOT NULL,
  "how_heard" text,
  "language" text NOT NULL DEFAULT 'es',
  "marketing_consent" boolean NOT NULL DEFAULT false,
  "marketing_consent_at" timestamptz,
  "terms_accepted_at" timestamptz NOT NULL DEFAULT now(),
  "email_verified_at" timestamptz,
  "link_token_hash" text,
  "link_token_expires_at" timestamptz,
  "last_login_at" timestamptz,
  "session_epoch" integer NOT NULL DEFAULT 0,
  "created_at" timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE "site_accounts" ADD COLUMN IF NOT EXISTS "session_epoch" integer NOT NULL DEFAULT 0;
CREATE UNIQUE INDEX IF NOT EXISTS "site_accounts_email_uq" ON "site_accounts" ("email");
CREATE INDEX IF NOT EXISTS "site_accounts_link_token_idx" ON "site_accounts" ("link_token_hash");

CREATE TABLE IF NOT EXISTS "site_account_redemptions" (
  "id" varchar PRIMARY KEY DEFAULT gen_random_uuid(),
  "account_id" varchar NOT NULL REFERENCES "site_accounts"("id") ON DELETE CASCADE,
  "percent" integer NOT NULL CHECK ("percent" > 0),
  "code" varchar(30) NOT NULL,
  "created_at" timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS "site_account_redemptions_account_idx" ON "site_account_redemptions" ("account_id");
`;

export async function applySiteAccountsEnsure(pool: Pool): Promise<{
  applied: boolean;
  durationMs: number;
  error?: string;
}> {
  const started = Date.now();
  const client = await pool.connect();
  try {
    const lockRes = await client.query<{ locked: boolean }>(
      "SELECT pg_try_advisory_lock($1::bigint) AS locked",
      [ADVISORY_LOCK_ID.toString()],
    );
    if (lockRes.rows[0]?.locked !== true) {
      return { applied: false, durationMs: Date.now() - started, error: "lock-held-by-other-instance" };
    }
    try {
      await client.query(SQL);
      return { applied: true, durationMs: Date.now() - started };
    } finally {
      await client.query("SELECT pg_advisory_unlock($1::bigint)", [ADVISORY_LOCK_ID.toString()]);
    }
  } catch (err) {
    return {
      applied: false,
      durationMs: Date.now() - started,
      error: err instanceof Error ? err.message : String(err),
    };
  } finally {
    client.release();
  }
}
