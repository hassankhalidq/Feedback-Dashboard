import { useState, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Trophy, ChevronDown, ChevronUp } from "lucide-react";
import type { Feedback } from "@shared/schema";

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

interface MonthWinner {
  month: string;
  year: number;
  product: string;
  count: number;
  image?: string;
  isContender: boolean;
}

interface BestSellingMonthProps {
  feedbacks: Feedback[];
}

export function BestSellingMonth({ feedbacks }: BestSellingMonthProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const monthlyWinners = useMemo(() => {
    const monthlyData = new Map<string, Map<string, { count: number; image?: string }>>();

    feedbacks.forEach((feedback) => {
      const date = new Date(feedback.timestamp);
      const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      
      if (!monthlyData.has(monthKey)) {
        monthlyData.set(monthKey, new Map());
      }
      
      const monthProducts = monthlyData.get(monthKey)!;
      const existing = monthProducts.get(feedback.product) || { count: 0 };
      monthProducts.set(feedback.product, {
        count: existing.count + 1,
        image: feedback.image || existing.image,
      });
    });

    const now = new Date();
    const currentMonthKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;

    const winners: MonthWinner[] = [];

    Array.from(monthlyData.entries())
      .sort((a, b) => b[0].localeCompare(a[0]))
      .forEach(([monthKey, products]) => {
        const [year, month] = monthKey.split('-').map(Number);
        const monthName = new Date(year, month - 1).toLocaleDateString('en-US', { 
          month: 'long',
          year: 'numeric'
        });

        const sortedProducts = Array.from(products.entries())
          .sort((a, b) => {
            if (b[1].count !== a[1].count) {
              return b[1].count - a[1].count;
            }
            return a[0].localeCompare(b[0]);
          });

        const topProduct = sortedProducts[0];

        if (topProduct) {
          const isContender = monthKey === currentMonthKey;
          winners.push({
            month: monthName,
            year,
            product: topProduct[0],
            count: topProduct[1].count,
            image: topProduct[1].image,
            isContender,
          });
        }
      });

    return winners;
  }, [feedbacks]);

  const currentWinner = monthlyWinners[0];
  const pastWinners = monthlyWinners.slice(1);

  if (!currentWinner) {
    return (
      <Card className="border-card-border">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Trophy className="w-5 h-5 text-yellow-600" />
            <CardTitle className="text-xl font-semibold">
              🏆 Best Selling Item
            </CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground text-center py-4" data-testid="text-no-data">
            No data yet
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-card-border">
      <CardHeader>
        <div className="flex items-center gap-2">
          <Trophy className="w-5 h-5 text-yellow-600" />
          <CardTitle className="text-xl font-semibold">
            🏆 Best Selling Item – {currentWinner.month}
          </CardTitle>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-center gap-4 mb-4">
          <img
            src={currentWinner.image ? productImages[currentWinner.image] || placeholderImg : placeholderImg}
            alt={currentWinner.product}
            className="w-20 h-20 rounded-lg object-cover shadow-md"
            data-testid="img-best-selling"
          />
          <div>
            <h3 className="text-2xl font-bold text-foreground" data-testid="text-best-selling-product">
              {currentWinner.product}
            </h3>
            <p className="text-sm text-muted-foreground" data-testid="text-best-selling-count">
              {currentWinner.count} {currentWinner.count === 1 ? "review" : "reviews"} this month
            </p>
          </div>
        </div>

        {pastWinners.length > 0 && (
          <Collapsible open={isExpanded} onOpenChange={setIsExpanded}>
            <CollapsibleTrigger asChild>
              <Button
                variant="ghost"
                className="w-full justify-between"
                data-testid="button-toggle-history"
              >
                <span>View Previous Months</span>
                {isExpanded ? (
                  <ChevronUp className="w-4 h-4" />
                ) : (
                  <ChevronDown className="w-4 h-4" />
                )}
              </Button>
            </CollapsibleTrigger>
            <CollapsibleContent className="mt-4 space-y-3">
              {pastWinners.map((winner, index) => (
                <div
                  key={`${winner.year}-${winner.month}`}
                  className="flex items-center gap-3 p-3 rounded-md bg-muted/50 hover-elevate transition-colors"
                  data-testid={`item-past-winner-${index}`}
                >
                  <div className="flex-shrink-0 text-2xl">
                    {winner.isContender ? "🥈" : "🥇"}
                  </div>
                  <img
                    src={winner.image ? productImages[winner.image] || placeholderImg : placeholderImg}
                    alt={winner.product}
                    className="w-12 h-12 rounded-md object-cover shadow-sm"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-foreground">
                      {winner.month}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {winner.product} – {winner.count} {winner.count === 1 ? "review" : "reviews"}
                    </p>
                  </div>
                  <div className="flex-shrink-0">
                    <span className="text-xs font-medium px-2 py-1 rounded-full bg-primary/10 text-primary">
                      {winner.isContender ? "Contender" : "Winner"}
                    </span>
                  </div>
                </div>
              ))}
            </CollapsibleContent>
          </Collapsible>
        )}
      </CardContent>
    </Card>
  );
}
