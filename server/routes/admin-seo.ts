import type { Express } from "express";
import { logger } from "../lib/logger";
import { db } from "../db";
import { getSeoTrends, getCompetitorTrends } from "../storage/seoAutopilot";
import {
  seoKeywords,
  seoRankings,
  seoCompetitors,
  seoCompetitorRankings,
  seoSerpFeatures,
  seoCampaigns,
  seoExperiments,
  seoConversions,
  seoLearnings,
  seoAlerts,
  seoReports,
  seoGeo,
  seoHealthChecks,
  seoUrlInspections,
} from "../../shared/schema";
import { eq, desc, gte, and, sql, count } from "drizzle-orm";
import { collectUrlInspections } from "../seo/collectors/urlInspection";
import { requireAdminSession } from "./auth-middleware";
import {
  getBotVisitsByBot,
  getTopBotPaths,
  getRecentBotVisits,
  getBotHourlyDistribution,
  getBotLanguageDistribution,
  getBotLastSeen,
  getBotVisitsForExport,
} from "../storage/aiBotVisits";
import { AI_CRAWLER_NAMES } from "../seo/constants";

export function registerSeoRoutes(app: Express): void {
  // Dashboard overview
  app.get("/api/admin/seo/dashboard", requireAdminSession, async (_req, res) => {
    try {
      const [keywordCount] = await db.select({ count: count() }).from(seoKeywords);
      const [campaignCount] = await db
        .select({ count: count() })
        .from(seoCampaigns)
        .where(eq(seoCampaigns.status, "active"));
      const [experimentCount] = await db
        .select({ count: count() })
        .from(seoExperiments)
        .where(eq(seoExperiments.status, "running"));
      const [alertCount] = await db
        .select({ count: count() })
        .from(seoAlerts)
        .where(eq(seoAlerts.status, "new"));

      const topKeywords = await db
        .select()
        .from(seoRankings)
        .innerJoin(seoKeywords, eq(seoRankings.keywordId, seoKeywords.id))
        .orderBy(desc(seoRankings.impressions))
        .limit(10);

      res.json({
        stats: {
          trackedKeywords: keywordCount.count,
          activeCampaigns: campaignCount.count,
          runningExperiments: experimentCount.count,
          pendingAlerts: alertCount.count,
        },
        topKeywords,
      });
    } catch (error) {
      res.status(500).json({ message: "Error fetching SEO dashboard" });
    }
  });

  // Trends (ranking charts + competitor comparison)
  app.get("/api/admin/seo/trends", requireAdminSession, async (req, res) => {
    try {
      const days = Math.max(1, Math.min(Number(req.query.days) || 30, 365));
      const [rankings, competitors] = await Promise.all([
        getSeoTrends(days),
        getCompetitorTrends(days),
      ]);
      res.json({ rankings, competitors });
    } catch (error) {
      logger.error("Failed to fetch SEO trends", { error });
      res.status(500).json({ message: "Error al cargar tendencias SEO" });
    }
  });

  // Keywords
  app.get("/api/admin/seo/keywords", requireAdminSession, async (req, res) => {
    try {
      const limit = Number(req.query.limit) || 50;
      const keywords = await db
        .select()
        .from(seoKeywords)
        .innerJoin(seoRankings, eq(seoKeywords.id, seoRankings.keywordId))
        .orderBy(desc(seoRankings.impressions))
        .limit(limit);
      res.json(keywords);
    } catch (error) {
      res.status(500).json({ message: "Error fetching keywords" });
    }
  });

  // Campaigns
  app.get("/api/admin/seo/campaigns", requireAdminSession, async (_req, res) => {
    try {
      const campaigns = await db
        .select()
        .from(seoCampaigns)
        .orderBy(desc(seoCampaigns.createdAt));
      res.json(campaigns);
    } catch (error) {
      res.status(500).json({ message: "Error fetching campaigns" });
    }
  });

  // Experiments
  app.get("/api/admin/seo/experiments", requireAdminSession, async (_req, res) => {
    try {
      const experiments = await db
        .select()
        .from(seoExperiments)
        .orderBy(desc(seoExperiments.executedAt))
        .limit(50);
      res.json(experiments);
    } catch (error) {
      res.status(500).json({ message: "Error fetching experiments" });
    }
  });

  // Competitors
  app.get("/api/admin/seo/competitors", requireAdminSession, async (_req, res) => {
    try {
      const competitors = await db.select().from(seoCompetitors);
      res.json(competitors);
    } catch (error) {
      res.status(500).json({ message: "Error fetching competitors" });
    }
  });

  // Alerts
  app.get("/api/admin/seo/alerts", requireAdminSession, async (_req, res) => {
    try {
      const alerts = await db
        .select()
        .from(seoAlerts)
        .orderBy(desc(seoAlerts.createdAt))
        .limit(50);
      res.json(alerts);
    } catch (error) {
      res.status(500).json({ message: "Error fetching alerts" });
    }
  });

  // Acknowledge alert
  app.post("/api/admin/seo/alerts/:id/acknowledge", requireAdminSession, async (req, res) => {
    try {
      const [alert] = await db
        .update(seoAlerts)
        .set({ status: "acknowledged" })
        .where(eq(seoAlerts.id, Number(req.params.id)))
        .returning();

      if (!alert) {
        return res.status(404).json({ message: "Alert not found" });
      }

      res.json(alert);
    } catch (error) {
      res.status(500).json({ message: "Error acknowledging alert" });
    }
  });

  // Reports
  app.get("/api/admin/seo/reports", requireAdminSession, async (_req, res) => {
    try {
      const reports = await db
        .select()
        .from(seoReports)
        .orderBy(desc(seoReports.createdAt))
        .limit(20);
      res.json(reports);
    } catch (error) {
      res.status(500).json({ message: "Error fetching reports" });
    }
  });

  // Manual SEM report trigger
  app.post("/api/admin/seo/sem-report", requireAdminSession, async (_req, res) => {
    try {
      const { generateSemReport } = await import("../seo/reports/sem");
      await generateSemReport();
      res.json({ message: "SEM report generated and sent" });
    } catch (error) {
      const msg = error instanceof Error ? error.message : String(error);
      logger.error("[SEM] Report generation failed", { error: msg });
      res.status(500).json({ message: "Error generating SEM report", error: msg });
    }
  });

  // GEO status
  app.get("/api/admin/seo/geo", requireAdminSession, async (_req, res) => {
    try {
      const geo = await db
        .select()
        .from(seoGeo)
        .orderBy(desc(seoGeo.date))
        .limit(50);
      res.json(geo);
    } catch (error) {
      res.status(500).json({ message: "Error fetching GEO status" });
    }
  });

  // Health checks
  app.get("/api/admin/seo/health", requireAdminSession, async (_req, res) => {
    try {
      const checks = await db
        .select()
        .from(seoHealthChecks)
        .orderBy(desc(seoHealthChecks.checkedAt))
        .limit(50);
      res.json(checks);
    } catch (error) {
      res.status(500).json({ message: "Error fetching health checks" });
    }
  });

  // Revenue attribution
  app.get("/api/admin/seo/revenue", requireAdminSession, async (_req, res) => {
    try {
      const revenue = await db
        .select()
        .from(seoConversions)
        .innerJoin(seoKeywords, eq(seoConversions.keywordId, seoKeywords.id))
        .orderBy(desc(seoConversions.revenue))
        .limit(50);
      res.json(revenue);
    } catch (error) {
      res.status(500).json({ message: "Error fetching revenue data" });
    }
  });

  // Learnings
  app.get("/api/admin/seo/learnings", requireAdminSession, async (_req, res) => {
    try {
      const learnings = await db
        .select()
        .from(seoLearnings)
        .orderBy(desc(seoLearnings.confidence))
        .limit(50);
      res.json(learnings);
    } catch (error) {
      res.status(500).json({ message: "Error fetching learnings" });
    }
  });

  // ===== URL Inspection coverage =====
  // GET /api/admin/seo/coverage — snapshot of indexation state per URL
  // Returns aggregated counts + the list. Mismatches and failures float to top.
  app.get("/api/admin/seo/coverage", requireAdminSession, async (_req, res) => {
    try {
      const rows = await db
        .select()
        .from(seoUrlInspections)
        .orderBy(desc(seoUrlInspections.canonicalMismatch), desc(seoUrlInspections.inspectedAt));

      const buckets = {
        total: rows.length,
        indexed: 0,
        notIndexed: 0,
        canonicalMismatch: 0,
        softFailures: 0,
        serverErrors: 0,
        blockedByNoindex: 0,
        blockedByRobots: 0,
        unknown: 0,
      };

      for (const row of rows) {
        const cov = (row.coverageState || "").toLowerCase();
        const fetch = (row.pageFetchState || "").toUpperCase();
        const indexing = (row.indexingState || "").toUpperCase();
        const robots = (row.robotsTxtState || "").toUpperCase();

        if (cov.includes("submitted and indexed") || cov.includes("indexed, not submitted")) {
          buckets.indexed += 1;
        } else if (row.coverageState) {
          buckets.notIndexed += 1;
        } else {
          buckets.unknown += 1;
        }

        if (row.canonicalMismatch) buckets.canonicalMismatch += 1;
        if (fetch === "SOFT_404") buckets.softFailures += 1;
        if (fetch === "SERVER_ERROR") buckets.serverErrors += 1;
        if (indexing === "BLOCKED_BY_NOINDEX") buckets.blockedByNoindex += 1;
        if (robots === "DISALLOWED") buckets.blockedByRobots += 1;
      }

      const lastInspectedAt = rows.length > 0 ? rows[0].inspectedAt : null;

      res.json({ buckets, lastInspectedAt, urls: rows });
    } catch (error) {
      logger.error("Error fetching URL inspection coverage", {
        error: error instanceof Error ? error.message : String(error),
      });
      res.status(500).json({ message: "Error fetching coverage" });
    }
  });

  // POST /api/admin/seo/coverage/refresh — manual trigger
  // body: { limit?: number; onlyMissing?: boolean; urls?: string[]; pathPrefix?: string }
  //   urls       — explicit list (skips sitemap discovery)
  //   pathPrefix — filter sitemap URLs by path prefix (e.g. "/es/barco/")
  app.post("/api/admin/seo/coverage/refresh", requireAdminSession, async (req, res) => {
    try {
      const limit = typeof req.body?.limit === "number" ? req.body.limit : undefined;
      const onlyMissing = req.body?.onlyMissing === true;
      const urls = Array.isArray(req.body?.urls)
        ? req.body.urls.filter((u: unknown): u is string => typeof u === "string")
        : undefined;
      const pathPrefix = typeof req.body?.pathPrefix === "string" ? req.body.pathPrefix : undefined;
      const summary = await collectUrlInspections({ limit, onlyMissing, urls, pathPrefix });
      res.json(summary);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      const stack = error instanceof Error ? error.stack : undefined;
      logger.error("URL inspection refresh failed", { error: message, stack });
      // Leak the actual error to admin callers so we can diagnose without
      // requiring server log access. This route is admin-gated so the leak
      // surface is the operator only.
      res.status(500).json({
        message: "Error running URL inspection refresh",
        error: message,
        stack: stack?.split("\n").slice(0, 6).join("\n"),
      });
    }
  });

  // POST /api/admin/seo/distribution/enqueue — manual trigger for blog→tray
  // body: { languages?: string[]; platforms?: string[] }
  // Enqueues every published blog post into distribution_tray for the
  // specified platforms × languages, skipping rows that already exist.
  // Idempotent. Pairs with the boot run (schedulerService) and the cron
  // auto-publish (DISTRIBUTION_AUTO_PUBLISH=true).
  app.post("/api/admin/seo/distribution/enqueue", requireAdminSession, async (req, res) => {
    try {
      const { enqueuePublishedBlogsForDistribution } = await import("../services/distribution/enqueueBlogPost");
      const languages = Array.isArray(req.body?.languages)
        ? req.body.languages.filter((l: unknown): l is string => typeof l === "string")
        : undefined;
      const platforms = Array.isArray(req.body?.platforms)
        ? req.body.platforms.filter((p: unknown): p is string => typeof p === "string")
        : undefined;
      const summary = await enqueuePublishedBlogsForDistribution({
        languages: languages as never,
        platforms: platforms as never,
      });
      res.json(summary);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      logger.error("Distribution enqueue failed", { error: message });
      res.status(500).json({ message: "Error enqueueing distribution", error: message });
    }
  });

  // GET /api/admin/seo/bot-visits — AI crawler visit summary
  // Surfaces how often GPTBot/ClaudeBot/PerplexityBot indexed the site over
  // the last N days, plus the most-crawled paths and a tail of recent hits.
  // Query: ?days=30&topPaths=20&recent=50
  app.get("/api/admin/seo/bot-visits", requireAdminSession, async (req, res) => {
    try {
      const days = Math.min(Math.max(parseInt((req.query.days as string) || "30", 10) || 30, 1), 365);
      const topPathsLimit = Math.min(Math.max(parseInt((req.query.topPaths as string) || "20", 10) || 20, 1), 200);
      const recentLimit = Math.min(Math.max(parseInt((req.query.recent as string) || "50", 10) || 50, 1), 500);
      // Use allSettled so one failing query doesn't tank the whole response —
      // each section degrades independently and the error is surfaced inline.
      const [byBotResult, topPathsResult, recentResult] = await Promise.allSettled([
        getBotVisitsByBot(days),
        getTopBotPaths(days, topPathsLimit),
        getRecentBotVisits(recentLimit),
      ]);
      const unwrap = <T>(r: PromiseSettledResult<T[]>, label: string): { rows: T[]; error: string | null } => {
        if (r.status === "fulfilled") return { rows: r.value, error: null };
        const msg = r.reason instanceof Error ? r.reason.message : String(r.reason);
        logger.error(`[bot-visits] ${label} query failed`, { error: msg });
        return { rows: [], error: msg };
      };
      const byBot = unwrap(byBotResult, "byBot");
      const topPaths = unwrap(topPathsResult, "topPaths");
      const recent = unwrap(recentResult, "recent");
      const totalVisits = byBot.rows.reduce((sum, row) => sum + (row as { visits: number }).visits, 0);
      res.json({
        windowDays: days,
        totalVisits,
        byBot: byBot.rows,
        topPaths: topPaths.rows,
        recent: recent.rows,
        errors: {
          byBot: byBot.error,
          topPaths: topPaths.error,
          recent: recent.error,
        },
      });
    } catch (error) {
      const msg = error instanceof Error ? error.message : String(error);
      logger.error("Error fetching AI bot visits", { error: msg });
      res.status(500).json({ message: "Error fetching AI bot visits", error: msg });
    }
  });

  // GET /api/admin/seo/cannibalization — keyword cannibalization conflicts
  // Two pages of mine ranking for the same keyword in the top 50 hurts both
  // (Google can't decide which to surface). On-demand: runs the detector
  // and returns conflicts; not cached, expect ~500ms latency.
  app.get("/api/admin/seo/cannibalization", requireAdminSession, async (_req, res) => {
    try {
      const { detectCannibalization } = await import("../seo/analyzers/cannibalization");
      const conflicts = await detectCannibalization();
      res.json({ count: conflicts.length, conflicts });
    } catch (error) {
      const msg = error instanceof Error ? error.message : String(error);
      logger.error("Error detecting cannibalization", { error: msg });
      res.status(500).json({ message: "Error detecting cannibalization", error: msg });
    }
  });

  // GET /api/admin/seo/orphans — pages without internal inbound links
  // Crawls the homepage + DB-tracked seoLinks and reports KNOWN_PAGES that
  // are not linked from anywhere. On-demand; performs an HTTP fetch.
  app.get("/api/admin/seo/orphans", requireAdminSession, async (_req, res) => {
    try {
      const { detectOrphanPages } = await import("../seo/analyzers/orphans");
      const orphans = await detectOrphanPages();
      res.json({ count: orphans.length, orphans });
    } catch (error) {
      const msg = error instanceof Error ? error.message : String(error);
      logger.error("Error detecting orphan pages", { error: msg });
      res.status(500).json({ message: "Error detecting orphan pages", error: msg });
    }
  });

  // GET /api/admin/seo/bot-visits/timing — hourly distribution of hits
  // Used to tell apart share-driven traffic (clusters at human-active hours)
  // from crawl-driven traffic (uniform across 24h). Optional filters by bot
  // and path. Returns 24 buckets with zeros where there were no hits.
  // Query: ?bot=Meta-ExternalAgent&path=/&days=30
  app.get("/api/admin/seo/bot-visits/timing", requireAdminSession, async (req, res) => {
    try {
      const days = Math.min(Math.max(parseInt((req.query.days as string) || "30", 10) || 30, 1), 365);
      const botName = typeof req.query.bot === "string" && req.query.bot.length > 0
        ? req.query.bot
        : undefined;
      const path = typeof req.query.path === "string" && req.query.path.length > 0
        ? req.query.path
        : undefined;
      const buckets = await getBotHourlyDistribution({ botName, path, days });
      const total = buckets.reduce((sum, b) => sum + b.visits, 0);
      res.json({
        windowDays: days,
        botName: botName ?? null,
        path: path ?? null,
        total,
        buckets,
      });
    } catch (error) {
      const msg = error instanceof Error ? error.message : String(error);
      logger.error("Error fetching bot visit timing", { error: msg });
      res.status(500).json({ message: "Error fetching bot visit timing", error: msg });
    }
  });

  // GET /api/admin/seo/bot-visits/language-distribution
  // Per-bot per-language visit counts so the dashboard can show "what % of
  // ChatGPT hits go to /es vs /en". Aggregated server-side because the cross
  // product is small (~23 bots × ~9 languages).
  app.get("/api/admin/seo/bot-visits/language-distribution", requireAdminSession, async (req, res) => {
    try {
      const days = Math.min(Math.max(parseInt((req.query.days as string) || "30", 10) || 30, 1), 365);
      const rows = await getBotLanguageDistribution(days);
      res.json({ windowDays: days, rows });
    } catch (error) {
      const msg = error instanceof Error ? error.message : String(error);
      logger.error("Error fetching bot language distribution", { error: msg });
      res.status(500).json({ message: "Error fetching language distribution", error: msg });
    }
  });

  // GET /api/admin/seo/bot-visits/last-seen
  // Latest hit per bot + visits over 7/30 day windows. Lets the dashboard
  // surface "PerplexityBot hasn't crawled in 12 days" alerts. Also flags any
  // bot name that arrived but isn't in our canonical AI_CRAWLER_NAMES list
  // (i.e. a new crawler showed up — worth investigating).
  app.get("/api/admin/seo/bot-visits/last-seen", requireAdminSession, async (_req, res) => {
    try {
      const rows = await getBotLastSeen();
      const known = new Set<string>(AI_CRAWLER_NAMES as readonly string[]);
      const unknownBots = rows.filter((r) => !known.has(r.botName) && r.botName !== "_boot_self_test");
      res.json({ rows, unknownBots, canonicalBots: Array.from(known) });
    } catch (error) {
      const msg = error instanceof Error ? error.message : String(error);
      logger.error("Error fetching bot last-seen", { error: msg });
      res.status(500).json({ message: "Error fetching last-seen", error: msg });
    }
  });

  // GET /api/admin/seo/bot-visits/export.csv
  // Streams the last N days of raw bot visits as CSV. Hard cap of 5000 rows
  // (defined in storage). Useful for ad-hoc analysis in spreadsheets.
  app.get("/api/admin/seo/bot-visits/export.csv", requireAdminSession, async (req, res) => {
    try {
      const days = Math.min(Math.max(parseInt((req.query.days as string) || "30", 10) || 30, 1), 365);
      const rows = await getBotVisitsForExport(days, 5000);
      const escape = (v: unknown): string => {
        if (v == null) return "";
        const s = String(v);
        return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
      };
      const header = ["timestamp", "bot_name", "user_agent", "path", "method", "lang", "status_code"].join(",");
      const body = rows
        .map((r) =>
          [
            r.timestamp instanceof Date ? r.timestamp.toISOString() : String(r.timestamp),
            escape(r.botName),
            escape(r.userAgent),
            escape(r.path),
            escape(r.method),
            escape(r.lang ?? ""),
            escape(r.statusCode ?? ""),
          ].join(","),
        )
        .join("\n");
      res.setHeader("Content-Type", "text/csv; charset=utf-8");
      res.setHeader("Content-Disposition", `attachment; filename="bot-visits-${days}d.csv"`);
      res.send(`${header}\n${body}\n`);
    } catch (error) {
      const msg = error instanceof Error ? error.message : String(error);
      logger.error("Error exporting bot visits", { error: msg });
      res.status(500).json({ message: "Error exporting CSV", error: msg });
    }
  });
}
