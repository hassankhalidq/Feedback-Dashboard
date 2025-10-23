import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertFeedbackSchema } from "@shared/schema";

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
