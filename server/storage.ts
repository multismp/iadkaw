import { type Player, type InsertPlayer } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getPlayers(): Promise<Player[]>;
  getPlayer(id: string): Promise<Player | undefined>;
  getPlayerByUsername(username: string): Promise<Player | undefined>;
  createPlayer(player: InsertPlayer): Promise<Player>;
  updatePlayer(id: string, updates: Partial<InsertPlayer>): Promise<Player | undefined>;
  deletePlayer(id: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private players: Map<string, Player>;

  constructor() {
    this.players = new Map();
    
    // Initialize with demo data
    const demoPlayers: Player[] = [
      {
        id: "1",
        username: "Marlowww",
        points: 405,
        region: "NA",
        title: "combat_grandmaster",
        tiers: { ltm: "HT1", vanilla: "HT1", uhc: "LT1", pot: "LT1", axe: "LT1", mace: "HT1", smp: "HT1", sword: "LT1", nethop: "LT1" },
        createdAt: new Date(),
      },
      {
        id: "2", 
        username: "ItzRealMe",
        points: 330,
        region: "NA",
        title: "combat_master",
        tiers: { ltm: "HT2", vanilla: "HT1", uhc: "LT2", pot: "HT1", axe: "LT2", mace: "LT2", smp: "HT1", sword: "HT2", nethop: "HT1" },
        createdAt: new Date(),
      },
      {
        id: "3",
        username: "Swight", 
        points: 260,
        region: "NA",
        title: "combat_master",
        tiers: { ltm: "LT1", vanilla: "LT2", uhc: "HT1", pot: "HT3", axe: "LT1", mace: "LT2", smp: "HT1", sword: "LT2", nethop: "HT3" },
        createdAt: new Date(),
      }
    ];

    demoPlayers.forEach(player => {
      this.players.set(player.id, player);
    });
  }

  async getPlayers(): Promise<Player[]> {
    return Array.from(this.players.values()).sort((a, b) => b.points - a.points);
  }

  async getPlayer(id: string): Promise<Player | undefined> {
    return this.players.get(id);
  }

  async getPlayerByUsername(username: string): Promise<Player | undefined> {
    return Array.from(this.players.values()).find(
      (player) => player.username.toLowerCase() === username.toLowerCase(),
    );
  }

  async createPlayer(insertPlayer: InsertPlayer): Promise<Player> {
    const id = randomUUID();
    const player: Player = { 
      ...insertPlayer, 
      id, 
      createdAt: new Date(),
      tiers: insertPlayer.tiers || {}
    };
    this.players.set(id, player);
    return player;
  }

  async updatePlayer(id: string, updates: Partial<InsertPlayer>): Promise<Player | undefined> {
    const player = this.players.get(id);
    if (!player) return undefined;

    const updatedPlayer: Player = { ...player, ...updates };
    this.players.set(id, updatedPlayer);
    return updatedPlayer;
  }

  async deletePlayer(id: string): Promise<boolean> {
    return this.players.delete(id);
  }
}

export const storage = new MemStorage();
