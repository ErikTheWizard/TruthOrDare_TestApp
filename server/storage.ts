import { type Player, type InsertPlayer } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Player management
  getAllPlayers(): Promise<Player[]>;
  getPlayer(id: string): Promise<Player | undefined>;
  createPlayer(player: InsertPlayer): Promise<Player>;
  updatePlayer(id: string, player: Partial<InsertPlayer>): Promise<Player | undefined>;
  deletePlayer(id: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private players: Map<string, Player>;

  constructor() {
    this.players = new Map();
    
    // Add a default "Generic Player" on initialization
    const genericId = randomUUID();
    this.players.set(genericId, {
      id: genericId,
      name: "Generic Player",
      preferences: "Open to most activities",
      boundaries: "Respect privacy and comfort levels",
      spicyLevel: 5,
      capabilities: "Can participate in all standard activities",
      otherNotes: "Default player for general gameplay"
    });
  }

  async getAllPlayers(): Promise<Player[]> {
    return Array.from(this.players.values());
  }

  async getPlayer(id: string): Promise<Player | undefined> {
    return this.players.get(id);
  }

  async createPlayer(insertPlayer: InsertPlayer): Promise<Player> {
    const id = randomUUID();
    const player: Player = { 
      id,
      name: insertPlayer.name,
      preferences: insertPlayer.preferences || "",
      boundaries: insertPlayer.boundaries || "",
      spicyLevel: insertPlayer.spicyLevel ?? 5,
      capabilities: insertPlayer.capabilities || "",
      otherNotes: insertPlayer.otherNotes || "",
    };
    this.players.set(id, player);
    return player;
  }

  async updatePlayer(id: string, updates: Partial<InsertPlayer>): Promise<Player | undefined> {
    const existing = this.players.get(id);
    if (!existing) return undefined;
    
    const updated: Player = { 
      ...existing, 
      ...updates,
      spicyLevel: updates.spicyLevel !== undefined ? updates.spicyLevel : existing.spicyLevel,
    };
    this.players.set(id, updated);
    return updated;
  }

  async deletePlayer(id: string): Promise<boolean> {
    return this.players.delete(id);
  }
}

export const storage = new MemStorage();
