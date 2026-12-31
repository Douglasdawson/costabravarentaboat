import express, { type Express } from "express";
import { z } from "zod";
import { eq } from "drizzle-orm";
import { storage } from "../storage";
import { insertBoatSchema, updateBoatSchema, boats } from "@shared/schema";
import { requireAdminSession, requireTabAccess } from "./auth";
import { NotAPhotoError, saveBoatPhoto } from "../lib/boatPhotos";
import { logger } from "../lib/logger";
import { audit } from "../lib/audit";
import { db } from "../db";

const boatReorderSchema = z.object({
  order: z.array(z.object({
    id: z.string().min(1),
    displayOrder: z.number().int().min(0),
  })).min(1, "Orden requerido"),
});

export function registerAdminFleetRoutes(app: Express) {
  // ===== BOAT MANAGEMENT =====

  // Get ALL boats (including inactive) for CRM
  app.get("/api/admin/boats", requireAdminSession, requireTabAccess("fleet"), async (req, res) => {
    try {
      const allBoats = await db.select().from(boats).orderBy(boats.displayOrder);
      res.json(allBoats);
    } catch (error: unknown) {
      logger.error("[Admin] Error fetching all boats", { error: error instanceof Error ? error.message : String(error) });
      res.status(500).json({ message: "Error interno del servidor" });
    }
  });

  app.post("/api/admin/boats", requireAdminSession, requireTabAccess("fleet"), async (req, res) => {
    try {
      const validationResult = insertBoatSchema.safeParse(req.body);
      if (!validationResult.success) {
        return res.status(400).json({
          message: "Datos invalidos",
          errors: validationResult.error.flatten().fieldErrors,
        });
      }
      const newBoat = await storage.createBoat(validationResult.data);
      audit(req, "create", "boat", newBoat.id, {
        snapshot: {
          name: newBoat.name,
          capacity: newBoat.capacity,
          requiresLicense: newBoat.requiresLicense,
          deposit: newBoat.deposit,
        },
      });
      res.status(201).json(newBoat);
    } catch (error: unknown) {
      logger.error("[Admin] Error creating boat", { error: error instanceof Error ? error.message : String(error) });
      res.status(500).json({ message: "Error interno del servidor" });
    }
  });

  app.patch("/api/admin/boats/:id", requireAdminSession, requireTabAccess("fleet"), async (req, res) => {
    try {
      const existingBoat = await storage.getBoat(req.params.id);
      if (!existingBoat) {
        return res.status(404).json({ message: "Barco no encontrado" });
      }
      const parsed = updateBoatSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({
          message: "Datos invalidos",
          errors: parsed.error.flatten().fieldErrors,
        });
      }
      const updatedBoat = await storage.updateBoat(req.params.id, parsed.data);
      if (updatedBoat) {
        const changes: Record<string, { from: unknown; to: unknown }> = {};
        for (const field of Object.keys(parsed.data) as Array<keyof typeof parsed.data>) {
          const before = (existingBoat as Record<string, unknown>)[field as string];
          const after = (updatedBoat as Record<string, unknown>)[field as string];
          if (JSON.stringify(before) !== JSON.stringify(after)) {
            changes[field as string] = { from: before, to: after };
          }
        }
        if (Object.keys(changes).length > 0) {
          audit(req, "update", "boat", req.params.id, { changes });
        }
      }
      res.json(updatedBoat);
    } catch (error: unknown) {
      logger.error("[Admin] Error updating boat", { error: error instanceof Error ? error.message : String(error) });
      res.status(500).json({ message: "Error interno del servidor" });
    }
  });

  app.delete("/api/admin/boats/:id", requireAdminSession, requireTabAccess("fleet"), async (req, res) => {
    try {
      const existingBoat = await storage.getBoat(req.params.id);
      if (!existingBoat) {
        return res.status(404).json({ message: "Barco no encontrado" });
      }
      await db.delete(boats).where(eq(boats.id, req.params.id));
      audit(req, "delete", "boat", req.params.id, { name: existingBoat.name });
      res.json({ message: "Barco eliminado correctamente" });
    } catch (error: unknown) {
      logger.error("[Admin] Error deleting boat", { error: error instanceof Error ? error.message : String(error) });
      res.status(500).json({ message: "Error interno del servidor" });
    }
  });

  app.post("/api/admin/boats/reorder", requireAdminSession, requireTabAccess("fleet"), async (req, res) => {
    try {
      const parsed = boatReorderSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({
          message: "Datos invalidos",
          errors: parsed.error.flatten().fieldErrors,
        });
      }

      const { order } = parsed.data;
      // Run the updates concurrently instead of awaiting each in series (N+1).
      await Promise.all(
        order.map((item) =>
          storage.updateBoat(item.id, { displayOrder: item.displayOrder }),
        ),
      );
      audit(req, "reorder", "boats", "bulk", { order });
      res.json({ message: "Orden actualizado correctamente" });
    } catch (error: unknown) {
      logger.error("[Admin] Error reordering boats", { error: error instanceof Error ? error.message : String(error) });
      res.status(500).json({ message: "Error interno del servidor" });
    }
  });

  // Rename boat ID (primary key migration)
  app.post("/api/admin/boats/:id/rename", requireAdminSession, requireTabAccess("fleet"), async (req, res) => {
    try {
      const { newId } = req.body;
      if (!newId || typeof newId !== "string") {
        return res.status(400).json({ message: "newId is required" });
      }
      const existing = await storage.getBoat(req.params.id);
      if (!existing) {
        return res.status(404).json({ message: "Barco no encontrado" });
      }
      // Insert new row with new ID, copy all fields
      const { id: _oldId, ...rest } = existing;
      await db.insert(boats).values({ ...rest, id: newId });
      // Delete old row
      await db.delete(boats).where(eq(boats.id, req.params.id));
      audit(req, "rename", "boat", req.params.id, { from: req.params.id, to: newId });
      res.json({ message: `Boat ID renamed from ${req.params.id} to ${newId}` });
    } catch (error: unknown) {
      logger.error("[Admin] Error renaming boat", { error: error instanceof Error ? error.message : String(error) });
      res.status(500).json({ message: "Error interno del servidor" });
    }
  });

  app.post("/api/admin/init-boats", requireAdminSession, requireTabAccess("fleet"), async (req, res) => {
    try {
      const { BOAT_DATA } = await import("@shared/boatData");

      const boatsToCreate = Object.values(BOAT_DATA).map((boat) => {
        const capacityMatch = boat.specifications.capacity.match(/(\d+)/);
        const capacity = capacityMatch ? parseInt(capacityMatch[1]) : 5;
        const depositMatch = boat.specifications.deposit.match(/(\d+)/);
        const deposit = depositMatch ? `${depositMatch[1]}.00` : "0.00";
        const requiresLicense = ["pacific-craft-625", "trimarchi-57s", "mingolla-brava-19"].includes(
          boat.id
        );

        return {
          id: boat.id,
          name: boat.name,
          capacity: capacity,
          requiresLicense: requiresLicense,
          deposit: deposit,
          isActive: true,
          imageUrl: boat.image || null,
          imageGallery: [],
          subtitle: boat.subtitle,
          description: boat.description,
          specifications: boat.specifications,
          equipment: boat.equipment,
          included: boat.included,
          features: boat.features,
          pricing: boat.pricing,
          extras: boat.extras,
        };
      });

      const createdBoats = [];
      for (const boatData of boatsToCreate) {
        try {
          const boat = await storage.createBoat(boatData);
          createdBoats.push(boat);
        } catch (error: unknown) {
          logger.warn("Boat might already exist", { boatId: boatData.id, error: error instanceof Error ? error.message : String(error) });
        }
      }

      audit(req, "bulk-init", "boats", "init", {
        created: createdBoats.map((b) => b.id),
        totalAttempted: boatsToCreate.length,
      });

      res.json({
        message: "Boats initialization completed",
        created: createdBoats.length,
        total: boatsToCreate.length,
      });
    } catch (error: unknown) {
      logger.error("[Admin] Error initializing boats", { error: error instanceof Error ? error.message : String(error) });
      res.status(500).json({ message: "Error interno del servidor" });
    }
  });

  // ===== IMAGE UPLOAD =====

  app.post(
    "/api/admin/boat-images",
    requireAdminSession,
    requireTabAccess("fleet"),
    express.raw({ type: "image/*", limit: "25mb" }),
    async (req, res) => {
      if (!Buffer.isBuffer(req.body) || req.body.length === 0) {
        return res.status(400).json({ message: "Falta la imagen" });
      }
      try {
        const path = await saveBoatPhoto(req.body);
        // The request timeout may have answered already: a second answer would crash the process.
        if (!res.headersSent) res.status(201).json({ path });
      } catch (error: unknown) {
        if (res.headersSent) return;
        if (error instanceof NotAPhotoError) {
          return res.status(400).json({ message: "El archivo no es una imagen valida" });
        }
        logger.error("Error saving boat image", { error: error instanceof Error ? error.message : String(error) });
        res.status(500).json({ message: "No se ha podido guardar la imagen" });
      }
    }
  );
}
