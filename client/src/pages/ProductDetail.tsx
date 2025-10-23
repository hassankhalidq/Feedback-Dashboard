import { useState, useEffect, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { useParams, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FeedbackList } from "@/components/FeedbackList";
import { RatingStars } from "@/components/RatingStars";
import { ArrowLeft, BarChart3, Moon, Sun, TrendingUp, MessageSquare } from "lucide-react";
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

export default function ProductDetail() {
  const { productName } = useParams<{ productName: string }>();
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
      setIsDark(true);
      document.documentElement.classList.add("dark");
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = !isDark;
    setIsDark(newTheme);
    if (newTheme) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  };

  const { data: allFeedbacks = [], isLoading } = useQuery<Feedback[]>({
    queryKey: ["/api/feedback"],
  });

  const decodedProductName = decodeURIComponent(productName || "");
  
  const productFeedbacks = useMemo(() => {
    return allFeedbacks.filter(f => f.product === decodedProductName);
  }, [allFeedbacks, decodedProductName]);

  const stats = useMemo(() => {
    if (productFeedbacks.length === 0) {
      return {
        averageRating: 0,
        totalReviews: 0,
        sentimentBreakdown: { Positive: 0, Neutral: 0, Negative: 0 },
        ratingDistribution: { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 },
      };
    }

    const averageRating = productFeedbacks.reduce((sum, f) => sum + f.rating, 0) / productFeedbacks.length;
    
    const sentimentBreakdown = productFeedbacks.reduce((acc, f) => {
      acc[f.sentiment]++;
      return acc;
    }, { Positive: 0, Neutral: 0, Negative: 0 } as Record<string, number>);

    const ratingDistribution = productFeedbacks.reduce((acc, f) => {
      acc[f.rating]++;
      return acc;
    }, { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 } as Record<number, number>);

    return {
      averageRating,
      totalReviews: productFeedbacks.length,
      sentimentBreakdown,
      ratingDistribution,
    };
  }, [productFeedbacks]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <BarChart3 className="w-12 h-12 text-primary mx-auto mb-3 animate-pulse" />
          <p className="text-muted-foreground">Loading product details...</p>
        </div>
      </div>
    );
  }

  if (productFeedbacks.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <header className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <Link href="/dashboard">
                <Button variant="ghost" className="gap-2" data-testid="button-back-to-dashboard">
                  <ArrowLeft className="w-4 h-4" />
                  Back to Dashboard
                </Button>
              </Link>
              <Button
                variant="outline"
                size="icon"
                onClick={toggleTheme}
                data-testid="button-theme-toggle"
              >
                {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </Button>
            </div>
          </header>

          <div className="text-center py-16">
            <MessageSquare className="w-16 h-16 text-muted mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-foreground mb-2">No Feedback Found</h2>
            <p className="text-muted-foreground mb-6">
              No feedback has been submitted for "{decodedProductName}" yet.
            </p>
            <Link href="/dashboard">
              <Button>Return to Dashboard</Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <header className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <Link href="/dashboard">
              <Button variant="ghost" className="gap-2" data-testid="button-back-to-dashboard">
                <ArrowLeft className="w-4 h-4" />
                Back to Dashboard
              </Button>
            </Link>
            <Button
              variant="outline"
              size="icon"
              onClick={toggleTheme}
              data-testid="button-theme-toggle"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </Button>
          </div>

          <div className="mb-6">
            <div className="flex items-start gap-6 mb-4">
              <img
                src={productFeedbacks[0]?.image ? productImages[productFeedbacks[0].image] || placeholderImg : placeholderImg}
                alt={decodedProductName}
                className="w-32 h-32 md:w-40 md:h-40 rounded-lg object-cover shadow-lg flex-shrink-0"
                data-testid="img-product-detail"
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 mb-2">
                  <BarChart3 className="w-8 h-8 text-primary flex-shrink-0" />
                  <h1 className="text-3xl font-bold text-foreground" data-testid="text-product-name">
                    {decodedProductName}
                  </h1>
                </div>
                <p className="text-sm text-muted-foreground">
                  Detailed feedback analysis and insights
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card className="border-card-border">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Average Rating
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-3">
                  <p className="text-3xl font-bold text-foreground" data-testid="text-avg-rating">
                    {stats.averageRating.toFixed(1)}
                  </p>
                  <RatingStars rating={Math.round(stats.averageRating)} size="sm" />
                </div>
              </CardContent>
            </Card>

            <Card className="border-card-border">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Total Reviews
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold text-foreground" data-testid="text-total-reviews">
                  {stats.totalReviews}
                </p>
              </CardContent>
            </Card>

            <Card className="border-card-border">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Positive Sentiment
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold text-green-600" data-testid="text-positive-count">
                  {stats.sentimentBreakdown.Positive}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  {Math.round((stats.sentimentBreakdown.Positive / stats.totalReviews) * 100)}%
                </p>
              </CardContent>
            </Card>

            <Card className="border-card-border">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Needs Attention
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold text-red-600" data-testid="text-negative-count">
                  {stats.sentimentBreakdown.Negative}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  {stats.totalReviews > 0
                    ? Math.round((stats.sentimentBreakdown.Negative / stats.totalReviews) * 100)
                    : 0}%
                </p>
              </CardContent>
            </Card>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          <Card className="border-card-border lg:col-span-1">
            <CardHeader>
              <CardTitle className="text-lg">Sentiment Breakdown</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-foreground">Positive</span>
                  <span className="text-sm font-medium text-green-600" data-testid="text-sentiment-positive">
                    {stats.sentimentBreakdown.Positive}
                  </span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div
                    className="bg-green-600 h-2 rounded-full transition-all"
                    style={{
                      width: `${(stats.sentimentBreakdown.Positive / stats.totalReviews) * 100}%`,
                    }}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-foreground">Neutral</span>
                  <span className="text-sm font-medium text-yellow-600" data-testid="text-sentiment-neutral">
                    {stats.sentimentBreakdown.Neutral}
                  </span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div
                    className="bg-yellow-600 h-2 rounded-full transition-all"
                    style={{
                      width: `${(stats.sentimentBreakdown.Neutral / stats.totalReviews) * 100}%`,
                    }}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-foreground">Negative</span>
                  <span className="text-sm font-medium text-red-600" data-testid="text-sentiment-negative">
                    {stats.sentimentBreakdown.Negative}
                  </span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div
                    className="bg-red-600 h-2 rounded-full transition-all"
                    style={{
                      width: `${(stats.sentimentBreakdown.Negative / stats.totalReviews) * 100}%`,
                    }}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-card-border lg:col-span-2">
            <CardHeader>
              <CardTitle className="text-lg">Rating Distribution</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {[5, 4, 3, 2, 1].map((rating) => (
                <div key={rating} className="space-y-1">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-foreground w-12">
                        {rating} Star{rating !== 1 ? 's' : ''}
                      </span>
                      <div className="w-full bg-muted rounded-full h-2 min-w-[200px]">
                        <div
                          className="bg-primary h-2 rounded-full transition-all"
                          style={{
                            width: `${(stats.ratingDistribution[rating] / stats.totalReviews) * 100}%`,
                          }}
                        />
                      </div>
                    </div>
                    <span className="text-sm font-medium text-muted-foreground ml-3" data-testid={`text-rating-${rating}-count`}>
                      {stats.ratingDistribution[rating]} ({Math.round((stats.ratingDistribution[rating] / stats.totalReviews) * 100)}%)
                    </span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary" />
            All Feedback
          </h2>
          <FeedbackList feedbacks={productFeedbacks} />
        </div>
      </div>
    </div>
  );
}
