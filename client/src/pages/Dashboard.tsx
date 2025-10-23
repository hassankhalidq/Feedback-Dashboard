import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { FeedbackForm } from "@/components/FeedbackForm";
import { ProductSummaryCard } from "@/components/ProductSummaryCard";
import { FeedbackList } from "@/components/FeedbackList";
import { BarChart3, Download, Trash2, Moon, Sun } from "lucide-react";
import { queryClient, apiRequest } from "@/lib/queryClient";
import type { Feedback, ProductSummary, InsertFeedback } from "@shared/schema";

export default function Dashboard() {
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

  const { data: feedbacks = [], isLoading } = useQuery<Feedback[]>({
    queryKey: ["/api/feedback"],
  });

  const createFeedbackMutation = useMutation({
    mutationFn: async (feedback: InsertFeedback) => {
      return await apiRequest("POST", "/api/feedback", feedback);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/feedback"] });
    },
  });

  const seedDataMutation = useMutation({
    mutationFn: async () => {
      return await apiRequest("POST", "/api/feedback/seed");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/feedback"] });
    },
  });

  const clearDataMutation = useMutation({
    mutationFn: async () => {
      return await apiRequest("DELETE", "/api/feedback");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/feedback"] });
    },
  });

  const handleSubmitFeedback = (feedback: InsertFeedback) => {
    createFeedbackMutation.mutate(feedback);
  };

  const calculateProductSummaries = (): ProductSummary[] => {
    const productMap = new Map<string, { totalRating: number; count: number }>();

    feedbacks.forEach((feedback) => {
      const existing = productMap.get(feedback.product) || { totalRating: 0, count: 0 };
      productMap.set(feedback.product, {
        totalRating: existing.totalRating + feedback.rating,
        count: existing.count + 1,
      });
    });

    const summaries: ProductSummary[] = Array.from(productMap.entries()).map(
      ([product, data]) => ({
        product,
        averageRating: data.totalRating / data.count,
        totalReviews: data.count,
      })
    );

    summaries.sort((a, b) => b.averageRating - a.averageRating);

    summaries.forEach((summary, index) => {
      if (index < 3 && summaries.length > 3) {
        summary.performance = "top";
      } else if (index >= summaries.length - 3 && summaries.length > 3) {
        summary.performance = "bottom";
      }
    });

    return summaries;
  };

  const seedDemoData = () => {
    seedDataMutation.mutate();
  };

  const clearAllData = () => {
    if (confirm("Are you sure you want to clear all feedback data? This action cannot be undone.")) {
      clearDataMutation.mutate();
    }
  };

  const productSummaries = calculateProductSummaries();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <BarChart3 className="w-12 h-12 text-primary mx-auto mb-3 animate-pulse" />
          <p className="text-muted-foreground">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <header className="mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
            <div className="flex items-center gap-3">
              <BarChart3 className="w-8 h-8 text-primary" />
              <h1 className="text-3xl font-bold text-foreground">Customer Feedback Dashboard</h1>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="icon"
                onClick={toggleTheme}
                data-testid="button-theme-toggle"
              >
                {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </Button>
              <Button
                variant="outline"
                onClick={seedDemoData}
                className="gap-2"
                disabled={seedDataMutation.isPending}
                data-testid="button-seed-demo"
              >
                <Download className="w-4 h-4" />
                Seed Demo Data
              </Button>
              <Button
                variant="outline"
                onClick={clearAllData}
                className="gap-2 text-destructive hover:text-destructive"
                disabled={clearDataMutation.isPending}
                data-testid="button-clear-data"
              >
                <Trash2 className="w-4 h-4" />
                Clear All Data
              </Button>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 mb-8">
          <div className="lg:col-span-2">
            <FeedbackForm onSubmit={handleSubmitFeedback} />
          </div>

          <div className="lg:col-span-3">
            <div className="mb-6">
              <h2 className="text-xl font-semibold text-foreground mb-4">Product Performance</h2>
              {productSummaries.length === 0 ? (
                <div className="bg-card border border-card-border rounded-xl p-12 text-center">
                  <BarChart3 className="w-12 h-12 text-muted mx-auto mb-3" />
                  <p className="text-muted-foreground" data-testid="text-no-products">
                    No products to display yet. Add feedback to see product performance.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                  {productSummaries.map((summary) => (
                    <ProductSummaryCard key={summary.product} summary={summary} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        <div>
          <FeedbackList feedbacks={feedbacks} />
        </div>
      </div>
    </div>
  );
}
