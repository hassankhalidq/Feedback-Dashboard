import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown } from "lucide-react";

interface PerformanceBadgeProps {
  performance: "top" | "bottom";
}

export function PerformanceBadge({ performance }: PerformanceBadgeProps) {
  if (performance === "top") {
    return (
      <Badge 
        className="bg-positive/10 text-positive-foreground border-positive/20 text-xs font-semibold gap-1"
        variant="outline"
        data-testid="badge-performance-top"
      >
        <TrendingUp className="w-3 h-3" />
        Top Performer
      </Badge>
    );
  }

  return (
    <Badge 
      className="bg-negative/10 text-negative-foreground border-negative/20 text-xs font-semibold gap-1"
      variant="outline"
      data-testid="badge-performance-bottom"
    >
      <TrendingDown className="w-3 h-3" />
      Needs Improvement
    </Badge>
  );
}
