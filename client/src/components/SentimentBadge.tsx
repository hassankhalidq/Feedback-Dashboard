import { Badge } from "@/components/ui/badge";

interface SentimentBadgeProps {
  sentiment: "Positive" | "Neutral" | "Negative";
}

export function SentimentBadge({ sentiment }: SentimentBadgeProps) {
  const variants = {
    Positive: "bg-positive/10 text-positive-foreground border-positive/20",
    Neutral: "bg-neutral/10 text-neutral-foreground border-neutral/20",
    Negative: "bg-negative/10 text-negative-foreground border-negative/20",
  };

  return (
    <Badge 
      variant="outline" 
      className={`${variants[sentiment]} text-xs font-semibold`}
      data-testid={`badge-sentiment-${sentiment.toLowerCase()}`}
    >
      {sentiment}
    </Badge>
  );
}
