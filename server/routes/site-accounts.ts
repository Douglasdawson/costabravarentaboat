import type { Express, Request, Response, NextFunction } from "express";
import rateLimit from "express-rate-limit";
import bcrypt from "bcrypt";
import crypto from "crypto";
import jwt from "jsonwebtoken";
import { z } from "zod";
import { and, eq, sql } from "drizzle-orm";
import { db } from "../db";
import { discountCodes, siteAccountRedemptions, siteAccounts, type SiteAccount } from "@shared/schema";
import { ESCOLA_NAUTICA_DOMAIN } from "@shared/escolaNauticaLinks";
import { computeLoyaltyBalance, isValidRedemption } from "@shared/siteAccountLoyalty";
import { isDev } from "../config";
import { logger } from "../lib/logger";
import { sendAccountLinkEmail } from "../services/emailService";
import { getAccountRentals } from "../lib/siteAccountRentals";
import { BCRYPT_ROUNDS, JWT_SECRET, checkRateLimit, trackFailedAttempt } from "./auth-middleware";

// Customer accounts of the public web (rentals, school, Boat Club). Separate from the CRM admin
// auth on purpose: own cookie and own signing key, so an account token can never pass as an admin one.

const COOKIE = "account_token";
const SESSION_DAYS = 30;
const LINK_TTL_MS = 60 * 60 * 1000;
// Derived key: same root secret, different purpose.
const ACCOUNT_SECRET = crypto.createHmac("sha256", JWT_SECRET).update("site-account").digest("hex");

export const HOW_HEARD = ["social", "ai", "friend", "search", "ad", "press", "other"] as const;

const registerSchema = z.object({
  email: z.string().trim().toLowerCase().email().max(200),
  password: z.string().min(8).max(72),
  firstName: z.string().trim().min(1).max(100),
  lastName: z.string().trim().min(1).max(100),
  phonePrefix: z.string().trim().regex(/^\+\d{1,4}$/),
  phone: z.string().trim().regex(/^[\d\s.\-()]{6,20}$/),
  howHeard: z.enum(HOW_HEARD),
  marketingConsent: z.boolean().default(false),
  acceptTerms: z.literal(true),
  language: z.string().trim().max(5).default("es"),
});
const loginSchema = z.object({ email: z.string().trim().toLowerCase().email(), password: z.string().min(1).max(72) });
const emailSchema = z.object({ email: z.string().trim().toLowerCase().email(), language: z.string().trim().max(5).optional() });

const hashToken = (t: string) => crypto.createHash("sha256").update(t).digest("hex");
// Compared against when the email is unknown so response time does not reveal which emails exist.
const DECOY_HASH = bcrypt.hashSync("decoy-password", BCRYPT_ROUNDS);

const limiter = (max: number) =>
  rateLimit({ windowMs: 60 * 60 * 1000, max, standardHeaders: true, legacyHeaders: false, message: { message: "Demasiados intentos. Prueba más tarde." } });
const registerLimiter = limiter(10);
const linkLimiter = limiter(8);
const jumpLimiter = limiter(30);

function setSession(res: Response, account: { id: string; sessionEpoch: number }) {
  const token = jwt.sign({ sub: account.id, typ: "site-account", ep: account.sessionEpoch }, ACCOUNT_SECRET, { expiresIn: `${SESSION_DAYS}d` });
  res.cookie(COOKIE, token, {
    httpOnly: true,
    secure: !isDev,
    sameSite: "lax",
    path: "/api",
    maxAge: SESSION_DAYS * 24 * 60 * 60 * 1000,
  });
}

function publicAccount(a: SiteAccount) {
  return {
    id: a.id,
    email: a.email,
    firstName: a.firstName,
    lastName: a.lastName,
    emailVerified: !!a.emailVerifiedAt,
  };
}

async function accountFromRequest(req: Request): Promise<SiteAccount | null> {
  const token = req.cookies?.[COOKIE];
  if (!token) return null;
  try {
    const p = jwt.verify(token, ACCOUNT_SECRET) as { sub?: string; typ?: string; ep?: number };
    if (p.typ !== "site-account" || !p.sub) return null;
    const [a] = await db.select().from(siteAccounts).where(eq(siteAccounts.id, p.sub)).limit(1);
    // A bumped epoch revokes every session issued before it.
    return a && a.sessionEpoch === (p.ep ?? 0) ? a : null;
  } catch {
    return null;
  }
}

type AccountRequest = Request & { account: SiteAccount };

async function requireAccount(req: Request, res: Response, next: NextFunction) {
  const a = await accountFromRequest(req);
  if (!a) return res.status(401).json({ message: "Inicia sesión para continuar" });
  (req as AccountRequest).account = a;
  next();
}

/** Anything keyed by email (rentals, loyalty, sister panels) needs the address proven by link. */
function requireVerified(req: Request, res: Response, next: NextFunction) {
  if (!(req as AccountRequest).account.emailVerifiedAt) {
    return res.status(403).json({ code: "email_unverified", message: "Confirma tu correo para ver esto" });
  }
  next();
}

/** Mints a one-time link token, stores only its hash, and mails the URL. */
async function sendLink(a: SiteAccount, lang: string) {
  const token = crypto.randomBytes(32).toString("base64url");
  await db
    .update(siteAccounts)
    .set({ linkTokenHash: hashToken(token), linkTokenExpiresAt: new Date(Date.now() + LINK_TTL_MS) })
    .where(eq(siteAccounts.id, a.id));
  const base = (process.env.PUBLIC_URL || "https://www.costabravarentaboat.com").replace(/\/$/, "");
  // Token in the fragment: it never reaches server logs or Referer headers.
  const url = `${base}/${lang === "en" ? "en" : "es"}/${lang === "en" ? "my-account" : "mi-cuenta"}#t=${token}`;
  await sendAccountLinkEmail({ to: a.email, firstName: a.firstName, url, lang });
}

const normLang = (l: string | undefined) => (l === "en" ? "en" : "es");

const SSO_TARGETS = {
  escuela: { url: () => process.env.ESCUELA_SSO_URL || ESCOLA_NAUTICA_DOMAIN, key: () => process.env.ESCUELA_SSO_KEY },
  club: { url: () => process.env.CLUB_SSO_URL, key: () => process.env.CLUB_SSO_KEY },
} as const;

export function registerSiteAccountRoutes(app: Express) {
  app.post("/api/account/register", registerLimiter, async (req, res) => {
    const parsed = registerSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ message: "Datos no válidos" });
    const d = parsed.data;
    try {
      const [exists] = await db.select().from(siteAccounts).where(eq(siteAccounts.email, d.email)).limit(1);
      if (exists?.emailVerifiedAt) return res.status(409).json({ code: "exists", message: "Ya existe una cuenta con este correo" });
      const values = {
        passwordHash: await bcrypt.hash(d.password, BCRYPT_ROUNDS),
        firstName: d.firstName,
        lastName: d.lastName,
        phonePrefix: d.phonePrefix,
        phone: d.phone,
        howHeard: d.howHeard,
        language: normLang(d.language),
        marketingConsent: d.marketingConsent,
        marketingConsentAt: d.marketingConsent ? new Date() : null,
      };
      // An UNVERIFIED row proves nothing about who owns the address, so a new sign-up replaces it
      // (and revokes the earlier registrant's session) instead of locking the real owner out.
      const [account] = exists
        ? await db.update(siteAccounts).set({ ...values, sessionEpoch: sql`${siteAccounts.sessionEpoch} + 1` }).where(eq(siteAccounts.id, exists.id)).returning()
        : await db.insert(siteAccounts).values({ email: d.email, ...values }).returning();
      await sendLink(account, normLang(d.language));
      setSession(res, account);
      res.status(201).json({ account: publicAccount(account) });
    } catch (err) {
      logger.error("[SiteAccount] register failed", { error: err instanceof Error ? err.message : String(err) });
      res.status(500).json({ message: "No se pudo crear la cuenta" });
    }
  });

  app.post("/api/account/login", async (req, res) => {
    const ip = req.ip ?? "unknown";
    if (!checkRateLimit(ip, res)) return;
    const parsed = loginSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ message: "Datos no válidos" });
    const [a] = await db.select().from(siteAccounts).where(eq(siteAccounts.email, parsed.data.email)).limit(1);
    const ok = await bcrypt.compare(parsed.data.password, a?.passwordHash ?? DECOY_HASH);
    if (!a || !ok) {
      trackFailedAttempt(ip);
      return res.status(401).json({ message: "Correo o contraseña incorrectos" });
    }
    await db.update(siteAccounts).set({ lastLoginAt: new Date() }).where(eq(siteAccounts.id, a.id));
    setSession(res, a);
    res.json({ account: publicAccount(a) });
  });

  app.post("/api/account/logout", (_req, res) => {
    res.clearCookie(COOKIE, { httpOnly: true, secure: !isDev, sameSite: "lax", path: "/api" });
    res.json({ ok: true });
  });

  // 200 + null when signed out: avoids a red 401 in the console on every page view.
  app.get("/api/account/me", async (req, res) => {
    const a = await accountFromRequest(req);
    res.json({ account: a ? publicAccount(a) : null });
  });

  // Same answer whether or not the account exists.
  app.post("/api/account/link", linkLimiter, async (req, res) => {
    const parsed = emailSchema.safeParse(req.body);
    if (parsed.success) {
      const [a] = await db.select().from(siteAccounts).where(eq(siteAccounts.email, parsed.data.email)).limit(1);
      if (a) await sendLink(a, normLang(parsed.data.language ?? a.language)).catch((e) =>
        logger.error("[SiteAccount] link failed", { error: e instanceof Error ? e.message : String(e) }));
    }
    res.json({ ok: true });
  });

  // Redeems the one-time token: proves the email, and signs in (also the password-less way in).
  app.post("/api/account/verify", linkLimiter, async (req, res) => {
    const token = typeof req.body?.token === "string" ? req.body.token : "";
    if (token.length < 20 || token.length > 100) return res.status(400).json({ message: "Enlace no válido" });
    const tokenHash = hashToken(token);
    const [row] = await db
      .select()
      .from(siteAccounts)
      .where(and(eq(siteAccounts.linkTokenHash, tokenHash), sql`${siteAccounts.linkTokenExpiresAt} > now()`))
      .limit(1);
    if (!row) return res.status(400).json({ message: "El enlace ha caducado o ya se usó" });
    // The password on an unverified row was typed by whoever filled the sign-up form, which may not
    // be the owner of the address. First verification therefore keeps it only when this browser is
    // the one that registered; otherwise it is replaced by an unusable hash and every session issued
    // before is revoked. That customer then signs in with the emailed link.
    const sameBrowser = (await accountFromRequest(req))?.id === row.id;
    const wipe = !row.emailVerifiedAt && !sameBrowser;
    const [a] = await db
      .update(siteAccounts)
      .set({
        emailVerifiedAt: sql`coalesce(${siteAccounts.emailVerifiedAt}, now())`,
        linkTokenHash: null,
        linkTokenExpiresAt: null,
        lastLoginAt: new Date(),
        ...(wipe
          ? { passwordHash: await bcrypt.hash(crypto.randomBytes(32).toString("hex"), BCRYPT_ROUNDS), sessionEpoch: sql`${siteAccounts.sessionEpoch} + 1` }
          : {}),
      })
      .where(and(eq(siteAccounts.id, row.id), eq(siteAccounts.linkTokenHash, tokenHash)))
      .returning();
    if (!a) return res.status(400).json({ message: "El enlace ha caducado o ya se usó" });
    setSession(res, a);
    res.json({ account: publicAccount(a) });
  });

  app.get("/api/account/alquileres", requireAccount, requireVerified, async (req, res) => {
    const a = (req as AccountRequest).account;
    const crm = await getAccountRentals(a.email);
    if (!crm) return res.status(503).json({ message: "No se pudo cargar tu historial ahora mismo" });
    const redemptions = await db
      .select()
      .from(siteAccountRedemptions)
      .where(eq(siteAccountRedemptions.accountId, a.id))
      .orderBy(sql`${siteAccountRedemptions.createdAt} desc`);
    const balance = computeLoyaltyBalance(crm.eligibleCount, redemptions.reduce((n, r) => n + r.percent, 0));
    const codes = redemptions.length
      ? await db.select({ code: discountCodes.code, uses: discountCodes.currentUses }).from(discountCodes)
          .where(sql`${discountCodes.code} in ${redemptions.map((r) => r.code)}`)
      : [];
    const used = new Map(codes.map((c) => [c.code, c.uses > 0]));
    res.json({
      rentals: crm.rentals,
      balance,
      redemptions: redemptions.map((r) => ({ code: r.code, percent: r.percent, createdAt: r.createdAt, used: used.get(r.code) ?? false })),
    });
  });

  // Turns credit into a personal single-use code, no expiry. Checked inside a transaction with the
  // account row locked so two parallel taps cannot spend the same credit twice.
  app.post("/api/account/canje", jumpLimiter, requireAccount, requireVerified, async (req, res) => {
    const a = (req as AccountRequest).account;
    const crm = await getAccountRentals(a.email);
    if (!crm) return res.status(503).json({ message: "No se pudo comprobar tu saldo ahora mismo" });
    try {
      const result = await db.transaction(async (tx) => {
        await tx.execute(sql`select id from site_accounts where id = ${a.id} for update`);
        const rows = await tx.select().from(siteAccountRedemptions).where(eq(siteAccountRedemptions.accountId, a.id));
        const { available } = computeLoyaltyBalance(crm.eligibleCount, rows.reduce((n, r) => n + r.percent, 0));
        if (!isValidRedemption(req.body?.percent, available)) return null;
        const percent = req.body.percent as number;
        const code = `FIDEL-${crypto.randomBytes(5).toString("hex").toUpperCase().slice(0, 7)}`;
        await tx.insert(discountCodes).values({ code, discountPercent: percent, maxUses: 1, customerEmail: a.email, isActive: true });
        await tx.insert(siteAccountRedemptions).values({ accountId: a.id, percent, code });
        return { code, percent };
      });
      if (!result) return res.status(400).json({ message: "Esa cantidad supera tu saldo disponible" });
      res.status(201).json(result);
    } catch (err) {
      logger.error("[SiteAccount] redeem failed", { error: err instanceof Error ? err.message : String(err) });
      res.status(500).json({ message: "No se pudo generar el código" });
    }
  });

  // Jump to a sister panel. The sister app mints a one-time sign-in URL for this email; only
  // called with a VERIFIED email so nobody can open someone else's student/member panel.
  app.post("/api/account/salto", jumpLimiter, requireAccount, requireVerified, async (req, res) => {
    const a = (req as AccountRequest).account;
    const target = SSO_TARGETS[req.body?.destino as keyof typeof SSO_TARGETS];
    if (!target) return res.status(400).json({ message: "Destino no válido" });
    const base = target.url();
    const key = target.key();
    if (!base || !key) return res.status(503).json({ code: "not_configured", message: "Este panel aún no está conectado" });
    try {
      const r = await fetch(`${base.replace(/\/$/, "")}/api/cuenta/sso-link`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-api-key": key },
        body: JSON.stringify({ email: a.email }),
        signal: AbortSignal.timeout(8000),
      });
      if (r.status === 404) return res.json({ found: false });
      if (!r.ok) throw new Error(`status ${r.status}`);
      const data = (await r.json()) as { url?: string };
      // The URL must point back to the panel we called, never elsewhere.
      if (!data.url || new URL(data.url).origin !== new URL(base).origin) throw new Error("unexpected url");
      res.json({ found: true, url: data.url });
    } catch (err) {
      logger.error("[SiteAccount] SSO jump failed", { destino: req.body?.destino, error: err instanceof Error ? err.message : String(err) });
      res.status(502).json({ message: "No se pudo abrir el panel. Inténtalo de nuevo." });
    }
  });
}
