import { pgTable, text, integer, varchar, bigint } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const feedback = pgTable("feedback", {
  id: varchar("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  product: text("product").notNull(),
  rating: integer("rating").notNull(),
  comment: text("comment").notNull(),
  sentiment: text("sentiment", { enum: ["Positive", "Neutral", "Negative"] }).notNull(),
  timestamp: bigint("timestamp", { mode: "number" }).notNull(),
});

export const insertFeedbackSchema = createInsertSchema(feedback).omit({ 
  id: true, 
  sentiment: true, 
  timestamp: true 
});

export const updateFeedbackSchema = insertFeedbackSchema.partial();

export type Feedback = typeof feedback.$inferSelect;
export type InsertFeedback = z.infer<typeof insertFeedbackSchema>;
export type UpdateFeedback = z.infer<typeof updateFeedbackSchema>;

export interface ProductSummary {
  product: string;
  averageRating: number;
  totalReviews: number;
  performance?: "top" | "bottom";
}
