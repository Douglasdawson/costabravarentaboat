import { defineConfig, devices } from "@playwright/test";
import { BASE_URL, E2E_PORT } from "./e2e/helpers";

// Local e2e suite. Starts (or reuses) the dev server on E2E_PORT, backed by the local Postgres
// (costabrava_dev). Boot migrations create any missing table, so a fresh database works.
//
// The .env behind this server holds REAL third-party credentials, so everything that talks to the
// outside world (WhatsApp/Telegram/Meta/GA4/email, and the production CRM database) is blanked in
// the server's environment. A test run must never message anyone or touch production.
const OUTBOUND_BLANKED = [
  "TWILIO_ACCOUNT_SID",
  "TWILIO_AUTH_TOKEN",
  "TWILIO_WHATSAPP_FROM",
  "TELEGRAM_BOT_TOKEN",
  "TELEGRAM_CHAT_ID",
  "META_WHATSAPP_TOKEN",
  "META_WHATSAPP_PHONE_ID",
  "META_PIXEL_ID",
  "META_CAPI_ACCESS_TOKEN",
  "META_ADS_ACCESS_TOKEN",
  "GA4_MEASUREMENT_ID",
  "GA4_API_SECRET",
  "RESEND_API_KEY",
  "SENDGRID_API_KEY",
  "CLUB_SSO_KEY",
  "CRM_API_KEY",
]
  .map(name => `${name}=`)
  .join(" ");

export default defineConfig({
  testDir: "./e2e",
  // Serial: the capture flows hit per-IP rate limits (booking-inquiries 5/h,
  // login 5/15min). One worker keeps the whole run under those ceilings.
  fullyParallel: false,
  workers: 1,
  retries: 0,
  timeout: 60_000,
  expect: { timeout: 10_000 },
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    baseURL: BASE_URL,
    trace: "on-first-retry",
    screenshot: "only-on-failure",
  },
  projects: [
    // Logs in once and persists the admin cookie to e2e/.auth/admin.json so the
    // rest of the suite reuses it (avoids the 5-logins/15min rate limit).
    { name: "setup", testMatch: /global\.setup\.ts/ },
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
      dependencies: ["setup"],
    },
  ],
  webServer: {
    command: `USE_LOCAL_PG=1 DATABASE_URL=postgresql://macbookpro@localhost:5432/costabrava_dev PORT=${E2E_PORT} NODE_ENV=development ${OUTBOUND_BLANKED} npx tsx server/index.ts`,
    // An endpoint only THIS app serves, so a foreign server on the port is never "reused".
    url: `${BASE_URL}/api/boats`,
    reuseExistingServer: true,
    timeout: 120_000,
  },
});
