import { z } from "zod";

export const feedbackSchema = z.object({
  id: z.string(),
  product: z.string().min(1, "Product name is required"),
  rating: z.number().min(1).max(5),
  comment: z.string().min(1, "Comment is required"),
  sentiment: z.enum(["Positive", "Neutral", "Negative"]),
  timestamp: z.number(),
});

export const insertFeedbackSchema = feedbackSchema.omit({ id: true, sentiment: true, timestamp: true });

export type Feedback = z.infer<typeof feedbackSchema>;
export type InsertFeedback = z.infer<typeof insertFeedbackSchema>;

export interface ProductSummary {
  product: string;
  averageRating: number;
  totalReviews: number;
  performance?: "top" | "bottom";
}
