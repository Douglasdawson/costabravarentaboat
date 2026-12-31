import type { Express, Request } from "express";
import { requireAdminSession } from "./auth";
import { logger } from "../lib/logger";
import { getYieldAnalytics } from "../storage/analytics";
import type { AuthenticatedRequest } from "../types";
import {
  getCachedAnalytics,
  syncAllAnalytics,
  isConfigured,
  fetchGSCOverview,
  fetchGSCKeywords,
  fetchGSCPages,
  fetchGA4Overview,
  fetchGA4TrafficSources,
  fetchGA4Devices,
  fetchGA4Countries,
  fetchGA4Conversions,
  fetchGA4DailyTrend,
} from "../services/googleAnalyticsService";

function getDateRange(days: number) {
  const end = new Date();
  const start = new Date(end.getTime() - days * 24 * 60 * 60 * 1000);
  return {
    startDate: start.toISOString().split("T")[0],
    endDate: end.toISOString().split("T")[0],
  };
}

export function registerAnalyticsRoutes(app: Express) {
  // Diagnostic: report email/SendGrid configuration + try a real send so we
  // can see why booking-request emails are not arriving in production.
  app.get("/api/admin/_diag/email-state", requireAdminSession, async (_req, res) => {
    try {
      const hasKey = !!process.env.RESEND_API_KEY;
      const mailKey = process.env.RESEND_API_KEY;
      const keyPrefix = mailKey ? mailKey.slice(0, 6) : null;
      const fromEmail = process.env.SENDGRID_FROM_EMAIL || "info@costabravarentaboat.com";
      const adminEmail = process.env.ADMIN_NOTIFICATION_EMAIL || "costabravarentaboat@gmail.com";

      // Attempt a real send and capture the actual error (instead of fire-and-forget swallow)
      let testSendResult: { ok: boolean; error?: string; response?: number } = { ok: false };
      if (hasKey) {
        try {
          const sgMail = (await import("../lib/mailTransport")).default;
          sgMail.setApiKey(process.env.RESEND_API_KEY!);
          const [response] = await sgMail.send({
            to: adminEmail,
            from: { email: fromEmail, name: "Costa Brava Rent a Boat - Diagnostic" },
            subject: "🔧 Diag: prueba de envío " + new Date().toISOString(),
            html: `<p>Test de envío desde /api/admin/_diag/email-state. Si recibes este mail, SendGrid funciona.</p>`,
          });
          testSendResult = { ok: true, response: response.statusCode };
        } catch (err: unknown) {
          const e = err as { message?: string; response?: { body?: unknown; statusCode?: number } };
          testSendResult = {
            ok: false,
            error: e.message || String(err),
            response: e.response?.statusCode,
            // @ts-expect-error - debug only
            sgBody: e.response?.body,
          };
        }
      }

      // Twilio / WhatsApp config + send test
      const tw = {
        hasAccountSid: !!process.env.TWILIO_ACCOUNT_SID,
        accountSidPrefix: process.env.TWILIO_ACCOUNT_SID ? process.env.TWILIO_ACCOUNT_SID.slice(0, 6) : null,
        hasAuthToken: !!process.env.TWILIO_AUTH_TOKEN,
        whatsappFrom: process.env.TWILIO_WHATSAPP_FROM || "(default sandbox: whatsapp:+14155238886)",
        adminPhone: process.env.ADMIN_NOTIFICATION_PHONE || "(default: +34611500372)",
      };
      let waTest: { ok: boolean; error?: string; sid?: string } = { ok: false };
      try {
        const { isTwilioConfigured, sendWhatsAppMessage } = await import("../messaging/twilioClient");
        if (isTwilioConfigured()) {
          const adminPhone = process.env.ADMIN_NOTIFICATION_PHONE || "+34611500372";
          const sid = await sendWhatsAppMessage(adminPhone, `🔧 Diag CBRB: prueba WhatsApp ${new Date().toISOString()}`);
          waTest = { ok: true, sid };
        } else {
          waTest = { ok: false, error: "Twilio not configured (missing SID/TOKEN)" };
        }
      } catch (err: unknown) {
        waTest = { ok: false, error: err instanceof Error ? err.message : String(err) };
      }

      res.json({
        sendgrid: {
          hasApiKey: hasKey,
          apiKeyPrefix: keyPrefix,
          fromEmail,
          adminEmail,
          testSendResult,
        },
        twilio: { ...tw, testSendResult: waTest },
      });
    } catch (error: unknown) {
      logger.error("[diag] email-state error", { error: error instanceof Error ? error.message : String(error) });
      res.status(500).json({ error: error instanceof Error ? error.message : String(error) });
    }
  });

  // Diagnostic: capture DB state from inside the deployed app process.
  // Hit this BEFORE and AFTER a deploy to see exactly what changes.
  app.get("/api/admin/_diag/db-state", requireAdminSession, async (_req, res) => {
    try {
      const { db } = await import("../db");
      const { sql } = await import("drizzle-orm");

      const [meta, tables] = await Promise.all([
        db.execute(sql`
          SELECT
            current_database() AS db_name,
            pg_postmaster_start_time()::text AS pg_started_at,
            current_setting('neon.endpoint_id', true) AS neon_endpoint,
            current_setting('neon.branch_id', true) AS neon_branch,
            current_setting('neon.project_id', true) AS neon_project,
            inet_server_addr()::text AS server_addr,
            current_setting('server_version') AS server_version,
            now()::text AS now,
            txid_current()::text AS current_txid
        `),
        db.execute(sql`
          SELECT
            relname,
            n_live_tup AS rows_now,
            n_tup_ins AS total_inserts,
            n_tup_upd AS total_updates,
            n_tup_del AS total_deletes,
            last_vacuum::text,
            last_analyze::text,
            last_autovacuum::text,
            last_autoanalyze::text
          FROM pg_stat_user_tables
          WHERE relname IN (
            'gsc_queries','ga4_daily_metrics','ga4_conversion_events',
            'seo_keywords','seo_rankings','psi_measurements','serp_snapshots',
            'oauth_connections','war_room_suggestions',
            'bookings','blog_posts','distribution_tray','mcp_tokens',
            'seo_autopilot_audit'
          )
          ORDER BY relname
        `),
      ]);

      // Plus existence check for tables that may be missing entirely
      const existence = await db.execute(sql`
        SELECT tablename
        FROM pg_tables
        WHERE schemaname = 'public'
          AND tablename IN (
            'gsc_queries','ga4_daily_metrics','ga4_conversion_events',
            'seo_keywords','seo_rankings','psi_measurements','serp_snapshots',
            'oauth_connections','war_room_suggestions'
          )
        ORDER BY tablename
      `);

      res.json({
        capturedAt: new Date().toISOString(),
        meta: meta.rows[0] || null,
        tables: tables.rows || [],
        analyticsTablesPresent: (existence.rows || []).map((r: { tablename: string }) => r.tablename),
      });
    } catch (error: unknown) {
      const msg = error instanceof Error ? error.message : String(error);
      logger.error("[diag] db-state error", { error: msg });
      res.status(500).json({ error: msg });
    }
  });

  // Status: check if Google Analytics services are configured
  app.get("/api/admin/analytics/status", requireAdminSession, async (_req, res) => {
    try {
      const configured = isConfigured();
      res.json({ configured, hasGSC: configured, hasGA4: configured });
    } catch (error: unknown) {
      logger.error("[Analytics] Error checking status", { error: error instanceof Error ? error.message : String(error) });
      res.status(500).json({ message: "Error obteniendo estado de analytics" });
    }
  });

  // Overview: combined GSC + GA4 overview
  app.get("/api/admin/analytics/overview", requireAdminSession, async (_req, res) => {
    try {
      const cachedGSC = await getCachedAnalytics("gsc", "overview");
      const cachedGA4 = await getCachedAnalytics("ga4", "overview");
      if (cachedGSC && cachedGA4) {
        return res.json({ data: { gsc: cachedGSC.data, ga4: cachedGA4.data }, cached: true, stale: cachedGSC.stale || cachedGA4.stale, cachedAt: cachedGSC.cachedAt });
      }
      if (!isConfigured()) {
        return res.json({ data: { gsc: null, ga4: null }, cached: false, configured: false });
      }
      const { startDate, endDate } = getDateRange(28);
      const [gsc, ga4] = await Promise.all([
        fetchGSCOverview(startDate, endDate),
        fetchGA4Overview(startDate, endDate),
      ]);
      res.json({ data: { gsc, ga4 }, cached: false });
    } catch (error: unknown) {
      const errMsg = error instanceof Error ? error.message : String(error);
      const errStack = error instanceof Error ? error.stack : "";
      logger.error("[Analytics] Error fetching overview", { error: errMsg, stack: errStack });
      res.status(500).json({ message: "Error obteniendo datos de overview", error: errMsg });
    }
  });

  // GSC Keywords
  app.get("/api/admin/analytics/keywords", requireAdminSession, async (req, res) => {
    try {
      const cached = await getCachedAnalytics("gsc", "keywords");
      if (cached) return res.json({ data: cached.data, cached: true, stale: cached.stale, cachedAt: cached.cachedAt });
      if (!isConfigured()) return res.json({ data: [], cached: false, configured: false });
      const days = parseInt(req.query.days as string) || 28;
      const { startDate, endDate } = getDateRange(days);
      const data = await fetchGSCKeywords(startDate, endDate);
      res.json({ data, cached: false });
    } catch (error: unknown) {
      logger.error("[Analytics] Error fetching keywords", { error: error instanceof Error ? error.message : String(error) });
      res.status(500).json({ message: "Error obteniendo datos de keywords" });
    }
  });

  // GSC Pages
  app.get("/api/admin/analytics/pages", requireAdminSession, async (req, res) => {
    try {
      const cached = await getCachedAnalytics("gsc", "pages");
      if (cached) return res.json({ data: cached.data, cached: true, stale: cached.stale, cachedAt: cached.cachedAt });
      if (!isConfigured()) return res.json({ data: [], cached: false, configured: false });
      const days = parseInt(req.query.days as string) || 28;
      const { startDate, endDate } = getDateRange(days);
      const data = await fetchGSCPages(startDate, endDate);
      res.json({ data, cached: false });
    } catch (error: unknown) {
      logger.error("[Analytics] Error fetching pages", { error: error instanceof Error ? error.message : String(error) });
      res.status(500).json({ message: "Error obteniendo datos de pages" });
    }
  });

  // GA4 Traffic Sources
  app.get("/api/admin/analytics/traffic", requireAdminSession, async (req, res) => {
    try {
      const cached = await getCachedAnalytics("ga4", "traffic");
      if (cached) return res.json({ data: cached.data, cached: true, stale: cached.stale, cachedAt: cached.cachedAt });
      if (!isConfigured()) return res.json({ data: [], cached: false, configured: false });
      const days = parseInt(req.query.days as string) || 28;
      const { startDate, endDate } = getDateRange(days);
      const data = await fetchGA4TrafficSources(startDate, endDate);
      res.json({ data, cached: false });
    } catch (error: unknown) {
      logger.error("[Analytics] Error fetching traffic sources", { error: error instanceof Error ? error.message : String(error) });
      res.status(500).json({ message: "Error obteniendo datos de traffic" });
    }
  });

  // GA4 Devices
  app.get("/api/admin/analytics/devices", requireAdminSession, async (_req, res) => {
    try {
      const cached = await getCachedAnalytics("ga4", "devices");
      if (cached) return res.json({ data: cached.data, cached: true, stale: cached.stale, cachedAt: cached.cachedAt });
      if (!isConfigured()) return res.json({ data: [], cached: false, configured: false });
      const { startDate, endDate } = getDateRange(28);
      const data = await fetchGA4Devices(startDate, endDate);
      res.json({ data, cached: false });
    } catch (error: unknown) {
      logger.error("[Analytics] Error fetching devices", { error: error instanceof Error ? error.message : String(error) });
      res.status(500).json({ message: "Error obteniendo datos de devices" });
    }
  });

  // GA4 Countries
  app.get("/api/admin/analytics/countries", requireAdminSession, async (_req, res) => {
    try {
      const cached = await getCachedAnalytics("ga4", "countries");
      if (cached) return res.json({ data: cached.data, cached: true, stale: cached.stale, cachedAt: cached.cachedAt });
      if (!isConfigured()) return res.json({ data: [], cached: false, configured: false });
      const { startDate, endDate } = getDateRange(28);
      const data = await fetchGA4Countries(startDate, endDate);
      res.json({ data, cached: false });
    } catch (error: unknown) {
      logger.error("[Analytics] Error fetching countries", { error: error instanceof Error ? error.message : String(error) });
      res.status(500).json({ message: "Error obteniendo datos de countries" });
    }
  });

  // GA4 Conversions
  app.get("/api/admin/analytics/conversions", requireAdminSession, async (_req, res) => {
    try {
      const cached = await getCachedAnalytics("ga4", "conversions");
      if (cached) return res.json({ data: cached.data, cached: true, stale: cached.stale, cachedAt: cached.cachedAt });
      if (!isConfigured()) return res.json({ data: [], cached: false, configured: false });
      const { startDate, endDate } = getDateRange(28);
      const data = await fetchGA4Conversions(startDate, endDate);
      res.json({ data, cached: false });
    } catch (error: unknown) {
      logger.error("[Analytics] Error fetching conversions", { error: error instanceof Error ? error.message : String(error) });
      res.status(500).json({ message: "Error obteniendo datos de conversions" });
    }
  });

  // Trends: GSC daily + GA4 daily for chart rendering
  app.get("/api/admin/analytics/trends", requireAdminSession, async (req, res) => {
    try {
      const cachedGSC = await getCachedAnalytics("gsc", "daily_trend");
      const cachedGA4 = await getCachedAnalytics("ga4", "daily_trend");
      if (cachedGSC && cachedGA4) {
        return res.json({ data: { gsc: cachedGSC.data, ga4: cachedGA4.data }, cached: true, stale: cachedGSC.stale || cachedGA4.stale, cachedAt: cachedGSC.cachedAt });
      }
      if (!isConfigured()) {
        return res.json({ data: { gsc: [], ga4: [] }, cached: false, configured: false });
      }
      const days = parseInt(req.query.days as string) || 30;
      const { startDate, endDate } = getDateRange(days);
      const [gsc, ga4] = await Promise.all([
        fetchGSCOverview(startDate, endDate),
        fetchGA4DailyTrend(startDate, endDate),
      ]);
      res.json({ data: { gsc, ga4 }, cached: false });
    } catch (error: unknown) {
      logger.error("[Analytics] Error fetching trends", { error: error instanceof Error ? error.message : String(error) });
      res.status(500).json({ message: "Error obteniendo datos de trends" });
    }
  });

  // Manual sync trigger
  app.post("/api/admin/analytics/sync", requireAdminSession, async (_req, res) => {
    try {
      if (!isConfigured()) {
        return res.status(400).json({ message: "Google Analytics no esta configurado" });
      }
      await syncAllAnalytics();
      res.json({ success: true, message: "Sincronizacion completada" });
    } catch (error: unknown) {
      logger.error("[Analytics] Error during manual sync", { error: error instanceof Error ? error.message : String(error) });
      res.status(500).json({ message: "Error durante la sincronizacion" });
    }
  });

  // Yield Management: revenue per boat hour
  // GET /api/admin/analytics/yield?from=2026-04-01&to=2026-10-31
  app.get("/api/admin/analytics/yield", requireAdminSession, async (req: Request, res) => {
    try {
      const from = req.query.from as string | undefined;
      const to = req.query.to as string | undefined;
      const tenantId = (req as AuthenticatedRequest).tenantId;

      // Validate date format if provided
      if (from && isNaN(Date.parse(from))) {
        return res.status(400).json({ message: "Parametro 'from' no es una fecha valida (YYYY-MM-DD)" });
      }
      if (to && isNaN(Date.parse(to))) {
        return res.status(400).json({ message: "Parametro 'to' no es una fecha valida (YYYY-MM-DD)" });
      }

      const data = await getYieldAnalytics(from, to, tenantId);
      res.json(data);
    } catch (error: unknown) {
      const errMsg = error instanceof Error ? error.message : String(error);
      logger.error("[Analytics] Error fetching yield data", { error: errMsg });
      res.status(500).json({ message: "Error obteniendo datos de yield management" });
    }
  });
}
