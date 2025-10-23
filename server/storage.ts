import { db } from "./db";
import { feedback, type Feedback, type InsertFeedback, type UpdateFeedback } from "@shared/schema";
import { desc, eq } from "drizzle-orm";

export interface IStorage {
  getAllFeedback(): Promise<Feedback[]>;
  createFeedback(feedback: InsertFeedback): Promise<Feedback>;
  updateFeedback(id: string, updates: UpdateFeedback): Promise<Feedback | null>;
  deleteFeedback(id: string): Promise<boolean>;
  clearAllFeedback(): Promise<void>;
  seedDemoData(): Promise<Feedback[]>;
}

export class DbStorage implements IStorage {
  async getAllFeedback(): Promise<Feedback[]> {
    return await db.select().from(feedback).orderBy(desc(feedback.timestamp));
  }

  async createFeedback(insertFeedback: InsertFeedback): Promise<Feedback> {
    const sentiment = this.analyzeSentiment(insertFeedback.comment);
    const newFeedback = {
      ...insertFeedback,
      sentiment,
      timestamp: Date.now(),
    };
    
    const [created] = await db.insert(feedback).values(newFeedback).returning();
    return created;
  }

  async updateFeedback(id: string, updates: UpdateFeedback): Promise<Feedback | null> {
    const updateData: any = { ...updates };
    
    if (updates.comment !== undefined) {
      updateData.sentiment = this.analyzeSentiment(updates.comment);
    }
    
    const [updated] = await db
      .update(feedback)
      .set(updateData)
      .where(eq(feedback.id, id))
      .returning();
    
    return updated || null;
  }

  async deleteFeedback(id: string): Promise<boolean> {
    const result = await db
      .delete(feedback)
      .where(eq(feedback.id, id))
      .returning();
    
    return result.length > 0;
  }

  async clearAllFeedback(): Promise<void> {
    await db.delete(feedback);
  }

  async seedDemoData(): Promise<Feedback[]> {
    await this.clearAllFeedback();
    
    const demoData = [
      {
        product: "Face Cream",
        rating: 5,
        comment: "Amazing texture and results!",
        sentiment: "Positive" as const,
        timestamp: Date.now() - 86400000,
      },
      {
        product: "Hair Serum",
        rating: 3,
        comment: "Okay product, nothing special",
        sentiment: "Neutral" as const,
        timestamp: Date.now() - 172800000,
      },
      {
        product: "Body Lotion",
        rating: 2,
        comment: "Too greasy and thick",
        sentiment: "Negative" as const,
        timestamp: Date.now() - 259200000,
      },
      {
        product: "Vitamin C Serum",
        rating: 4,
        comment: "Good, but pricey",
        sentiment: "Neutral" as const,
        timestamp: Date.now() - 345600000,
      },
      {
        product: "Face Wash",
        rating: 5,
        comment: "Love it! Feels refreshing",
        sentiment: "Positive" as const,
        timestamp: Date.now() - 432000000,
      },
    ];

    await db.insert(feedback).values(demoData);
    return this.getAllFeedback();
  }

  private analyzeSentiment(comment: string): "Positive" | "Neutral" | "Negative" {
    const lowerComment = comment.toLowerCase();
    const positiveWords = ["love", "great", "amazing", "perfect", "awesome", "excellent", "fantastic", "wonderful"];
    const negativeWords = ["bad", "hate", "poor", "terrible", "awful", "worst", "horrible", "disappointing"];

    const hasPositive = positiveWords.some(word => lowerComment.includes(word));
    const hasNegative = negativeWords.some(word => lowerComment.includes(word));

    if (hasPositive && !hasNegative) return "Positive";
    if (hasNegative && !hasPositive) return "Negative";
    return "Neutral";
  }
}

export const storage = new DbStorage();
