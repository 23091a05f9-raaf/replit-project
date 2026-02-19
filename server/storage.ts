import { db } from "./db";
import { bikes, type Bike, type InsertBike } from "@shared/schema";
import { eq } from "drizzle-orm";

export interface IStorage {
  getBikes(): Promise<Bike[]>;
  getBike(id: number): Promise<Bike | undefined>;
  createBike(bike: InsertBike): Promise<Bike>;
}

export class DatabaseStorage implements IStorage {
  async getBikes(): Promise<Bike[]> {
    return await db.select().from(bikes);
  }

  async getBike(id: number): Promise<Bike | undefined> {
    const [bike] = await db.select().from(bikes).where(eq(bikes.id, id));
    return bike;
  }

  async createBike(insertBike: InsertBike): Promise<Bike> {
    const [bike] = await db.insert(bikes).values(insertBike).returning();
    return bike;
  }
}

export const storage = new DatabaseStorage();
