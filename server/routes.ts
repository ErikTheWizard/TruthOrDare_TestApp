import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

export async function registerRoutes(app: Express): Promise<Server> {
  // This Truth or Dare app is frontend-only with hardcoded data
  // No API routes needed for the MVP
  
  // Future extensions could include:
  // - Multiplayer game sessions
  // - Custom question/dare submissions
  // - Game history tracking

  const httpServer = createServer(app);

  return httpServer;
}
