import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { RatingStars } from "./RatingStars";
import { PerformanceBadge } from "./PerformanceBadge";
import type { ProductSummary } from "@shared/schema";

interface ProductSummaryCardProps {
  summary: ProductSummary;
}

export function ProductSummaryCard({ summary }: ProductSummaryCardProps) {
  return (
    <Link href={`/dashboard/product/${encodeURIComponent(summary.product)}`}>
      <Card className="border-card-border hover-elevate active-elevate-2 transition-shadow relative cursor-pointer" data-testid={`card-product-${summary.product.toLowerCase().replace(/\s+/g, '-')}`}>
        <CardContent className="p-6">
          <div className="flex flex-col gap-3">
            <div className="flex items-start justify-between gap-2">
              <h3 className="text-base font-semibold text-foreground leading-tight" data-testid="text-product-name">
                {summary.product}
              </h3>
              {summary.performance && (
                <PerformanceBadge performance={summary.performance} />
              )}
            </div>
            
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold text-foreground" data-testid="text-average-rating">
                {summary.averageRating.toFixed(1)}
              </span>
              <RatingStars rating={Math.round(summary.averageRating)} size="sm" />
            </div>

            <p className="text-sm text-muted-foreground" data-testid="text-total-reviews">
              {summary.totalReviews} {summary.totalReviews === 1 ? "review" : "reviews"}
            </p>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
