import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, jsonb, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const players = pgTable("players", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  points: integer("points").notNull().default(0),
  region: text("region").notNull(),
  title: text("title").notNull(),
  tiers: jsonb("tiers").notNull().default({}),
  createdAt: timestamp("created_at").defaultNow(),
});

export const gameModes = [
  "overall",
  "ltm",
  "vanilla", 
  "uhc",
  "pot",
  "axe",
  "sword",
  "mace",
  "smp",
  "nethop"
] as const;

export const tierLevels = [
  "HT1",
  "HT2", 
  "HT3",
  "HT4",
  "HT5",
  "LT1",
  "LT2",
  "LT3",
  "LT4",
  "LT5"
] as const;

export const regions = [
  "NA",
  "EU", 
  "AS",
  "AU"
] as const;

export const titles = [
  "combat_grandmaster",
  "combat_master",
  "combat_ace", 
  "combat_warrior",
  "novice"
] as const;

export const insertPlayerSchema = createInsertSchema(players, {
  username: z.string().min(1).max(16),
  points: z.number().min(0),
  region: z.enum(regions),
  title: z.enum(titles),
  tiers: z.record(z.enum(gameModes), z.enum(tierLevels)).optional().default({}),
}).omit({
  id: true,
  createdAt: true,
});

export type InsertPlayer = z.infer<typeof insertPlayerSchema>;
export type Player = typeof players.$inferSelect;
export type GameMode = typeof gameModes[number];
export type TierLevel = typeof tierLevels[number];
export type Region = typeof regions[number];
export type Title = typeof titles[number];
