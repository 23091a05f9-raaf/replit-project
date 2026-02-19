import { pgTable, text, serial, integer, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const bikes = pgTable("bikes", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  type: text("type").notNull(), // 'electric' | 'petrol'
  price: integer("price").notNull(),
  imageUrl: text("image_url").notNull(),
  description: text("description").notNull(),
  specs: text("specs").notNull(), // JSON string or simple text for now
});

export const insertBikeSchema = createInsertSchema(bikes).omit({ id: true });

export type Bike = typeof bikes.$inferSelect;
export type InsertBike = z.infer<typeof insertBikeSchema>;
