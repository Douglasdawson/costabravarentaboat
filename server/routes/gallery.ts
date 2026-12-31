import type { Express } from "express";
import { z } from "zod";
import { storage } from "../storage";
import { requireAdminSession, requireAdminRole, requireTabAccess } from "./auth";
import { logger } from "../lib/logger";

// Block URLs pointing to private/internal networks (SSRF prevention)
function isSafeUrl(urlStr: string): boolean {
  try {
    const url = new URL(urlStr);
    if (url.protocol !== "https:") return false;
    const hostname = url.hostname;
    // Block private IP ranges and localhost
    if (hostname === "localhost" || hostname === "127.0.0.1" || hostname === "0.0.0.0") return false;
    if (hostname.startsWith("10.")) return false;
    if (hostname.startsWith("192.168.")) return false;
    if (hostname.startsWith("169.254.")) return false;
    if (/^172\.(1[6-9]|2\d|3[01])\./.test(hostname)) return false;
    if (hostname.endsWith(".local") || hostname.endsWith(".internal")) return false;
    return true;
  } catch {
    return false;
  }
}

const gallerySubmitSchema = z.object({
  imageUrl: z.string().url("URL de imagen invalida").refine(isSafeUrl, "URL no permitida"),
  caption: z.string().max(500).optional(),
  customerName: z.string().min(1, "El nombre es requerido").max(100),
  boatName: z.string().max(100).optional(),
  boatId: z.string().max(100).optional(),
  tripDate: z.string().optional(),
});

// Simple rate limiting for photo submissions
const submitAttempts = new Map<string, { count: number; firstAttempt: number }>();
const MAX_SUBMIT_ATTEMPTS = 5;
const SUBMIT_WINDOW_MS = 60 * 60 * 1000; // 1 hour
const SUBMIT_CLEANUP_INTERVAL = 10 * 60 * 1000; // 10 minutes

// Periodically clean up expired entries to prevent memory leak
setInterval(() => {
  const now = Date.now();
  submitAttempts.forEach((data, ip) => {
    if (now - data.firstAttempt > SUBMIT_WINDOW_MS) {
      submitAttempts.delete(ip);
    }
  });
}, SUBMIT_CLEANUP_INTERVAL).unref();

export function registerGalleryRoutes(app: Express) {
  // Public: get approved photos
  app.get("/api/gallery", async (_req, res) => {
    try {
      const photos = await storage.getApprovedPhotos();
      res.json(photos);
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "Unknown error";
      logger.error("[Gallery] Error fetching gallery", { error: message });
      res.status(500).json({ message: "Error interno del servidor" });
    }
  });

  // Public: submit a photo (rate limited)
  app.post("/api/gallery/submit", async (req, res) => {
    try {
      // Honeypot anti-bot check
      if (req.body.website) {
        return res.json({ success: true });
      }

      const clientIp = req.ip || req.socket.remoteAddress || "unknown";

      // Rate limit check
      const attempts = submitAttempts.get(clientIp);
      if (attempts) {
        if (Date.now() - attempts.firstAttempt > SUBMIT_WINDOW_MS) {
          submitAttempts.delete(clientIp);
        } else if (attempts.count >= MAX_SUBMIT_ATTEMPTS) {
          return res.status(429).json({ message: "Demasiados envíos. Intenta de nuevo más tarde." });
        }
      }

      const parsed = gallerySubmitSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({
          message: "Datos invalidos",
          errors: parsed.error.flatten().fieldErrors,
        });
      }

      const { imageUrl, caption, customerName, boatName, boatId, tripDate } = parsed.data;

      const photo = await storage.createClientPhoto({
        imageUrl,
        caption: caption || null,
        customerName,
        boatName: boatName || null,
        boatId: boatId || null,
        tripDate: tripDate ? new Date(tripDate) : null,
      });

      // Track submission
      const current = submitAttempts.get(clientIp);
      if (current) {
        current.count++;
      } else {
        submitAttempts.set(clientIp, { count: 1, firstAttempt: Date.now() });
      }

      res.status(201).json({
        success: true,
        photo,
        message: "Foto enviada. Será revisada antes de publicarse.",
      });
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "Unknown error";
      logger.error("[Gallery] Error submitting photo", { error: message });
      res.status(500).json({ message: "Error interno del servidor" });
    }
  });

  // Admin: get all photos (including unapproved)
  app.get("/api/admin/gallery", requireAdminSession, requireTabAccess("gallery"), async (_req, res) => {
    try {
      const photos = await storage.getAllPhotos();
      res.json(photos);
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "Unknown error";
      logger.error("[Gallery] Error fetching gallery", { error: message });
      res.status(500).json({ message: "Error interno del servidor" });
    }
  });

  // Admin: approve photo
  app.patch("/api/admin/gallery/:id/approve", requireAdminSession, requireTabAccess("gallery"), async (req, res) => {
    try {
      const updated = await storage.updateClientPhoto(req.params.id, {
        isApproved: true,
        approvedAt: new Date(),
      });
      if (!updated) {
        return res.status(404).json({ message: "Foto no encontrada" });
      }
      res.json(updated);
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "Unknown error";
      logger.error("[Gallery] Error approving photo", { error: message });
      res.status(500).json({ message: "Error interno del servidor" });
    }
  });

  // Admin: reject photo (set as not approved)
  app.patch("/api/admin/gallery/:id/reject", requireAdminSession, requireTabAccess("gallery"), async (req, res) => {
    try {
      const updated = await storage.updateClientPhoto(req.params.id, {
        isApproved: false,
        approvedAt: null,
      });
      if (!updated) {
        return res.status(404).json({ message: "Foto no encontrada" });
      }
      res.json(updated);
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "Unknown error";
      logger.error("[Gallery] Error rejecting photo", { error: message });
      res.status(500).json({ message: "Error interno del servidor" });
    }
  });

  // Admin: delete photo
  app.delete("/api/admin/gallery/:id", requireAdminSession, requireTabAccess("gallery"), requireAdminRole, async (req, res) => {
    try {
      const deleted = await storage.deleteClientPhoto(req.params.id);
      if (!deleted) {
        return res.status(404).json({ message: "Foto no encontrada" });
      }
      res.json({ message: "Foto eliminada correctamente" });
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "Unknown error";
      logger.error("[Gallery] Error deleting photo", { error: message });
      res.status(500).json({ message: "Error interno del servidor" });
    }
  });
}
