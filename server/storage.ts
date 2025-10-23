import { type Feedback, type InsertFeedback } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getAllFeedback(): Promise<Feedback[]>;
  createFeedback(feedback: InsertFeedback): Promise<Feedback>;
  clearAllFeedback(): Promise<void>;
  seedDemoData(): Promise<Feedback[]>;
}

export class MemStorage implements IStorage {
  private feedbacks: Map<string, Feedback>;

  constructor() {
    this.feedbacks = new Map();
  }

  async getAllFeedback(): Promise<Feedback[]> {
    return Array.from(this.feedbacks.values()).sort((a, b) => b.timestamp - a.timestamp);
  }

  async createFeedback(insertFeedback: InsertFeedback): Promise<Feedback> {
    const sentiment = this.analyzeSentiment(insertFeedback.comment);
    const feedback: Feedback = {
      ...insertFeedback,
      id: randomUUID(),
      sentiment,
      timestamp: Date.now(),
    };
    this.feedbacks.set(feedback.id, feedback);
    return feedback;
  }

  async clearAllFeedback(): Promise<void> {
    this.feedbacks.clear();
  }

  async seedDemoData(): Promise<Feedback[]> {
    this.feedbacks.clear();
    
    const demoData: Omit<Feedback, "id">[] = [
      {
        product: "Face Cream",
        rating: 5,
        comment: "Amazing texture and results!",
        sentiment: "Positive",
        timestamp: Date.now() - 86400000,
      },
      {
        product: "Hair Serum",
        rating: 3,
        comment: "Okay product, nothing special",
        sentiment: "Neutral",
        timestamp: Date.now() - 172800000,
      },
      {
        product: "Body Lotion",
        rating: 2,
        comment: "Too greasy and thick",
        sentiment: "Negative",
        timestamp: Date.now() - 259200000,
      },
      {
        product: "Vitamin C Serum",
        rating: 4,
        comment: "Good, but pricey",
        sentiment: "Neutral",
        timestamp: Date.now() - 345600000,
      },
      {
        product: "Face Wash",
        rating: 5,
        comment: "Love it! Feels refreshing",
        sentiment: "Positive",
        timestamp: Date.now() - 432000000,
      },
    ];

    demoData.forEach((data) => {
      const feedback: Feedback = {
        ...data,
        id: randomUUID(),
      };
      this.feedbacks.set(feedback.id, feedback);
    });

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

export const storage = new MemStorage();
