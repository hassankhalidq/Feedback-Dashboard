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
  image: text("image"),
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
  image?: string;
}

export interface Product {
  name: string;
  image: string;
}

export const PRODUCT_LIST: Product[] = [
  { name: "Face Cream", image: "stock_images/face_cream_skincare__5741e257.jpg" },
  { name: "Hair Serum", image: "stock_images/hair_serum_product_b_9466ebbb.jpg" },
  { name: "Body Lotion", image: "stock_images/body_lotion_product__155c5f56.jpg" },
  { name: "Vitamin C Serum", image: "stock_images/vitamin_c_serum_cosm_e8a2cd76.jpg" },
  { name: "Face Wash", image: "stock_images/face_wash_cleanser_p_4d88b092.jpg" },
];
