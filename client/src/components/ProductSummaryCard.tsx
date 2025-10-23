import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { RatingStars } from "./RatingStars";
import { PerformanceBadge } from "./PerformanceBadge";
import type { ProductSummary } from "@shared/schema";

import faceCreamImg from "@assets/stock_images/face_cream_skincare__5741e257.jpg";
import hairSerumImg from "@assets/stock_images/hair_serum_product_b_9466ebbb.jpg";
import bodyLotionImg from "@assets/stock_images/body_lotion_product__155c5f56.jpg";
import vitaminCImg from "@assets/stock_images/vitamin_c_serum_cosm_e8a2cd76.jpg";
import faceWashImg from "@assets/stock_images/face_wash_cleanser_p_4d88b092.jpg";
import placeholderImg from "@assets/stock_images/face_cream_skincare__5741e257.jpg";

const productImages: Record<string, string> = {
  "stock_images/face_cream_skincare__5741e257.jpg": faceCreamImg,
  "stock_images/hair_serum_product_b_9466ebbb.jpg": hairSerumImg,
  "stock_images/body_lotion_product__155c5f56.jpg": bodyLotionImg,
  "stock_images/vitamin_c_serum_cosm_e8a2cd76.jpg": vitaminCImg,
  "stock_images/face_wash_cleanser_p_4d88b092.jpg": faceWashImg,
};

interface ProductSummaryCardProps {
  summary: ProductSummary;
}

export function ProductSummaryCard({ summary }: ProductSummaryCardProps) {
  const imageSrc = summary.image ? productImages[summary.image] || placeholderImg : placeholderImg;
  
  return (
    <Link href={`/dashboard/product/${encodeURIComponent(summary.product)}`}>
      <Card className="border-card-border hover-elevate active-elevate-2 transition-shadow relative cursor-pointer" data-testid={`card-product-${summary.product.toLowerCase().replace(/\s+/g, '-')}`}>
        <CardContent className="p-6">
          <div className="flex gap-4">
            <img
              src={imageSrc}
              alt={summary.product}
              className="w-16 h-16 rounded-md object-cover flex-shrink-0 shadow-sm"
              data-testid="img-product"
            />
            <div className="flex flex-col gap-3 flex-1 min-w-0">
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
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
