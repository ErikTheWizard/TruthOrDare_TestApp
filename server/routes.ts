import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertPlayerSchema } from "@shared/schema";
import { getStrategy } from "./strategies";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Player management endpoints
  
  // GET /api/players - Get all players
  app.get("/api/players", async (req, res) => {
    try {
      const players = await storage.getAllPlayers();
      res.json(players);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch players" });
    }
  });

  // GET /api/players/:id - Get single player
  app.get("/api/players/:id", async (req, res) => {
    try {
      const player = await storage.getPlayer(req.params.id);
      if (!player) {
        return res.status(404).json({ error: "Player not found" });
      }
      res.json(player);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch player" });
    }
  });

  // POST /api/players - Create new player
  app.post("/api/players", async (req, res) => {
    try {
      const validatedData = insertPlayerSchema.parse(req.body);
      const player = await storage.createPlayer(validatedData);
      res.status(201).json(player);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid player data", details: error.errors });
      }
      res.status(500).json({ error: "Failed to create player" });
    }
  });

  // PUT /api/players/:id - Update player
  app.put("/api/players/:id", async (req, res) => {
    try {
      const validatedData = insertPlayerSchema.partial().parse(req.body);
      const player = await storage.updatePlayer(req.params.id, validatedData);
      if (!player) {
        return res.status(404).json({ error: "Player not found" });
      }
      res.json(player);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid player data", details: error.errors });
      }
      res.status(500).json({ error: "Failed to update player" });
    }
  });

  // DELETE /api/players/:id - Delete player
  app.delete("/api/players/:id", async (req, res) => {
    try {
      const success = await storage.deletePlayer(req.params.id);
      if (!success) {
        return res.status(404).json({ error: "Player not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete player" });
    }
  });

  // Truth/Dare generation endpoint
  // POST /api/generate - Generate truth or dare using specified strategy
  app.post("/api/generate", async (req, res) => {
    try {
      const { type, strategy, playerId, usedIds } = req.body;
      
      if (!type || !strategy) {
        return res.status(400).json({ error: "Type and strategy are required" });
      }

      // Get player if specified
      let player = null;
      if (playerId) {
        const foundPlayer = await storage.getPlayer(playerId);
        player = foundPlayer || null;
      }

      // Get the appropriate strategy
      const generationStrategy = getStrategy(strategy);

      // Generate truth or dare
      let result;
      if (type === "truth") {
        result = await generationStrategy.generateTruth(player, usedIds || []);
      } else if (type === "dare") {
        result = await generationStrategy.generateDare(player, usedIds || []);
      } else {
        return res.status(400).json({ error: "Type must be 'truth' or 'dare'" });
      }

      res.json(result);
    } catch (error) {
      console.error("Generation error:", error);
      res.status(500).json({ error: "Failed to generate truth/dare" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
