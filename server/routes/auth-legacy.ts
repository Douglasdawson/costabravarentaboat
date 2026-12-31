import type { Express, Response } from "express";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import crypto from "crypto";
import { storage } from "../storage";
import type { AdminJwtPayload, SaasJwtPayload, JwtPayload } from "../types";
import { logger } from "../lib/logger";
import { isDev } from "../config";
import {
  JWT_SECRET,
  ADMIN_COOKIE_NAME,
  loginAttempts,
  checkRateLimit,
  trackFailedAttempt,
  getTokenData,
  generateAdminToken,
  requireAdminSession,
} from "./auth-middleware";

/** Set the admin JWT as an HttpOnly cookie (browser cannot read it via JS). */
function setAdminCookie(res: Response, token: string): void {
  res.cookie(ADMIN_COOKIE_NAME, token, {
    httpOnly: true,
    secure: !isDev,
    sameSite: "strict",
    path: "/api",
    maxAge: 24 * 60 * 60 * 1000, // 24h — matches JWT expiry
  });
}

/** Clear the admin cookie on logout. */
function clearAdminCookie(res: Response): void {
  res.clearCookie(ADMIN_COOKIE_NAME, {
    httpOnly: true,
    secure: !isDev,
    sameSite: "strict",
    path: "/api",
  });
}

// ===== Legacy Admin Auth Route Registration =====

export function registerLegacyAuthRoutes(app: Express) {
  // Get current admin user info (legacy)
  app.get("/api/admin/me", requireAdminSession, async (req, res) => {
    const tokenData = await getTokenData(req);
    if (!tokenData) {
      return res.status(401).json({ message: "No autorizado" });
    }

    // If SaaS token, return full user info
    if ("tenantId" in tokenData) {
      const user = await storage.getUserById(tokenData.userId);
      const tenant = user ? await storage.getTenant(user.tenantId) : null;
      return res.json({
        username: user?.email || tokenData.email,
        role: tokenData.role,
        firstName: user?.firstName,
        lastName: user?.lastName,
        tenantName: tenant?.name,
        tenantSlug: tenant?.slug,
      });
    }

    // Legacy admin token
    res.json({
      username: (tokenData as AdminJwtPayload).username,
      role: tokenData.role,
    });
  });

  // Admin logout - blacklist the JWT token and clear HttpOnly cookie
  app.post("/api/admin/logout", requireAdminSession, async (req, res) => {
    // Read token from cookie or Authorization header
    const cookieToken = req.cookies?.[ADMIN_COOKIE_NAME];
    const authHeader = req.headers.authorization;
    const bearerToken = authHeader?.startsWith("Bearer ") ? authHeader.substring(7) : null;
    const token = cookieToken || bearerToken;

    if (token) {
      const decoded = jwt.decode(token) as JwtPayload | null;
      const expiresAt = decoded?.exp ? new Date(decoded.exp * 1000) : new Date(Date.now() + 24 * 60 * 60 * 1000);
      await storage.blacklistToken(token, expiresAt);
      await storage.deleteAdminSession(token);
    }
    clearAdminCookie(res);
    res.json({ success: true, message: "Sesion cerrada correctamente" });
  });

  // PIN login (legacy - owner + user PINs)
  app.post("/api/admin/login", async (req, res) => {
    try {
      const clientIp = req.ip || req.socket.remoteAddress || "unknown";
      if (!checkRateLimit(clientIp, res)) return;

      const { pin } = req.body;
      const adminPin = process.env.ADMIN_PIN;

      if (!adminPin) {
        return res.status(503).json({ message: "Admin access not configured" });
      }

      // 1. Check owner PIN (ADMIN_PIN env var) — timing-safe comparison.
      // Hash both to a fixed 32 bytes first: padEnd(64) counts CHARACTERS, so a multibyte
      // or >64-char PIN produced buffers of different BYTE length and timingSafeEqual threw
      // (500 instead of 401). SHA-256 digests are always 32 bytes.
      const pinHash = crypto.createHash("sha256").update(String(pin || ""), "utf8").digest();
      const adminPinHash = crypto.createHash("sha256").update(String(adminPin), "utf8").digest();
      if (crypto.timingSafeEqual(pinHash, adminPinHash)) {
        loginAttempts.delete(clientIp);
        const token = generateAdminToken("owner", "ivan", "owner");
        setAdminCookie(res, token);

        return res.json({
          success: true,
          role: "owner",
          username: "ivan",
          displayName: "Ivan",
          allowedTabs: null, // null = full access (owner)
          message: "Login successful",
        });
      }

      // 2. Check user PINs in admin_users table
      const usersWithPin = await storage.getAdminUsersWithPin();
      let matchedUser = null;
      for (const user of usersWithPin) {
        if (user.pin && await bcrypt.compare(String(pin), user.pin)) {
          matchedUser = user;
          break;
        }
      }

      if (!matchedUser) {
        trackFailedAttempt(clientIp);
        return res.status(401).json({ message: "PIN incorrecto" });
      }

      // Update last login
      await storage.updateAdminUser(matchedUser.id, { lastLoginAt: new Date() });

      loginAttempts.delete(clientIp);
      const allowedTabs = (matchedUser.allowedTabs as string[]) || [];
      const token = generateAdminToken(matchedUser.role, matchedUser.username, matchedUser.id, allowedTabs);
      setAdminCookie(res, token);

      res.json({
        success: true,
        role: matchedUser.role,
        username: matchedUser.username,
        displayName: matchedUser.displayName || matchedUser.username,
        allowedTabs,
        message: "Login successful",
      });
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "Unknown error";
      logger.error("[Auth] Error during PIN login", { error: message });
      res.status(500).json({ message: "Error interno del servidor" });
    }
  });

  // Username + password login (legacy)
  app.post("/api/admin/login-user", async (req, res) => {
    try {
      const clientIp = req.ip || req.socket.remoteAddress || "unknown";
      if (!checkRateLimit(clientIp, res)) return;

      const { username, password } = req.body;

      if (!username || !password) {
        return res.status(400).json({ message: "Usuario y contrasena requeridos" });
      }

      const user = await storage.getAdminUserByUsername(username);

      if (!user || !user.isActive) {
        trackFailedAttempt(clientIp);
        return res.status(401).json({ message: "Usuario o contrasena incorrectos" });
      }

      const passwordMatch = await bcrypt.compare(password, user.passwordHash);
      if (!passwordMatch) {
        trackFailedAttempt(clientIp);
        return res.status(401).json({ message: "Usuario o contrasena incorrectos" });
      }

      await storage.updateAdminUser(user.id, { lastLoginAt: new Date() });

      loginAttempts.delete(clientIp);
      // Pass allowedTabs into the token so requireTabAccess enforces the restriction.
      // Omitting it made requireTabAccess fall through to next() and granted full CRM
      // access to restricted employees who logged in with username+password.
      const token = generateAdminToken(user.role, user.username, user.id, (user.allowedTabs as string[]) || []);
      setAdminCookie(res, token);

      res.json({
        success: true,
        role: user.role,
        username: user.username,
        displayName: user.displayName || user.username,
        message: "Login successful",
      });
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "Unknown error";
      logger.error("[Auth] Error during user login", { error: message });
      res.status(500).json({ message: "Error interno del servidor" });
    }
  });
}
