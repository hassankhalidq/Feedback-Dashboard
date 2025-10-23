import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { RatingStars } from "./RatingStars";
import { SentimentBadge } from "./SentimentBadge";
import { MessageSquare, Clock } from "lucide-react";
import { formatDistanceToNow, format } from "date-fns";
import type { Feedback } from "@shared/schema";

interface FeedbackListProps {
  feedbacks: Feedback[];
}

export function FeedbackList({ feedbacks }: FeedbackListProps) {
  if (feedbacks.length === 0) {
    return (
      <Card className="border-card-border">
        <CardHeader>
          <div className="flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-primary" />
            <CardTitle className="text-xl font-semibold">All Feedback</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <div className="py-12 text-center">
            <MessageSquare className="w-12 h-12 text-muted mx-auto mb-3" />
            <p className="text-muted-foreground" data-testid="text-empty-state">
              No feedback yet. Be the first to share your thoughts!
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-card-border">
      <CardHeader>
        <div className="flex items-center gap-2">
          <MessageSquare className="w-5 h-5 text-primary" />
          <CardTitle className="text-xl font-semibold">All Feedback</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <div className="divide-y divide-border">
          {feedbacks.map((feedback) => (
            <div
              key={feedback.id}
              className="px-6 py-4 flex flex-col gap-3 hover-elevate transition-colors"
              data-testid={`item-feedback-${feedback.id}`}
            >
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 sm:items-start">
                <div className="flex-shrink-0 min-w-[140px]">
                  <p className="font-semibold text-foreground mb-1" data-testid="text-feedback-product">
                    {feedback.product}
                  </p>
                  <RatingStars rating={feedback.rating} size="sm" />
                </div>

                <div className="flex-1 min-w-0">
                  <p className="text-sm text-muted-foreground line-clamp-2" data-testid="text-feedback-comment">
                    {feedback.comment}
                  </p>
                </div>

                <div className="flex items-center gap-2 flex-shrink-0 self-start sm:self-center">
                  <SentimentBadge sentiment={feedback.sentiment} />
                </div>
              </div>

              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <Clock className="w-3 h-3" />
                <Tooltip>
                  <TooltipTrigger asChild>
                    <button
                      type="button"
                      className="cursor-help hover:text-foreground transition-colors underline decoration-dotted"
                      data-testid={`text-feedback-time-${feedback.id}`}
                      aria-label={`Submitted ${format(feedback.timestamp, "PPpp")}`}
                    >
                      {formatDistanceToNow(feedback.timestamp, { addSuffix: true })}
                    </button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>{format(feedback.timestamp, "PPpp")}</p>
                  </TooltipContent>
                </Tooltip>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
