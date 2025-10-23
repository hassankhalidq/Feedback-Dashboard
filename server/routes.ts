import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertFeedbackSchema, updateFeedbackSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  app.get("/api/feedback", async (_req, res) => {
    try {
      const feedbacks = await storage.getAllFeedback();
      res.json(feedbacks);
    } catch (error) {
      console.error("GET /api/feedback error:", error);
      res.status(500).json({ error: "Failed to fetch feedback" });
    }
  });

  app.post("/api/feedback", async (req, res) => {
    try {
      const validated = insertFeedbackSchema.parse(req.body);
      const feedback = await storage.createFeedback(validated);
      res.status(201).json(feedback);
    } catch (error) {
      console.error("POST /api/feedback error:", error);
      res.status(400).json({ error: "Invalid feedback data" });
    }
  });

  app.post("/api/feedback/seed", async (_req, res) => {
    try {
      const feedbacks = await storage.seedDemoData();
      res.json(feedbacks);
    } catch (error) {
      console.error("POST /api/feedback/seed error:", error);
      res.status(500).json({ error: "Failed to seed data" });
    }
  });

  app.patch("/api/feedback/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const validated = updateFeedbackSchema.parse(req.body);
      const updated = await storage.updateFeedback(id, validated);
      
      if (!updated) {
        return res.status(404).json({ error: "Feedback not found" });
      }
      
      res.json(updated);
    } catch (error) {
      console.error("PATCH /api/feedback/:id error:", error);
      res.status(400).json({ error: "Invalid feedback data" });
    }
  });

  app.delete("/api/feedback/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const deleted = await storage.deleteFeedback(id);
      
      if (!deleted) {
        return res.status(404).json({ error: "Feedback not found" });
      }
      
      res.status(204).send();
    } catch (error) {
      console.error("DELETE /api/feedback/:id error:", error);
      res.status(500).json({ error: "Failed to delete feedback" });
    }
  });

  app.delete("/api/feedback", async (_req, res) => {
    try {
      await storage.clearAllFeedback();
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to clear feedback" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
