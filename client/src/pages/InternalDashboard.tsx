import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ProductSummaryCard } from "@/components/ProductSummaryCard";
import { FeedbackList } from "@/components/FeedbackList";
import { BarChart3, Download, Trash2, Moon, Sun, ArrowLeft, FileDown, FileJson } from "lucide-react";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { format } from "date-fns";
import type { Feedback, ProductSummary } from "@shared/schema";

export default function InternalDashboard() {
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
    refetchInterval: 5000,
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

  const exportToCSV = () => {
    if (feedbacks.length === 0) {
      alert("No feedback data to export");
      return;
    }

    const headers = ["Product", "Rating", "Comment", "Sentiment", "Timestamp", "Date"];
    const rows = feedbacks.map((f) => [
      f.product,
      f.rating.toString(),
      `"${f.comment.replace(/"/g, '""')}"`,
      f.sentiment,
      f.timestamp.toString(),
      format(f.timestamp, "yyyy-MM-dd HH:mm:ss"),
    ]);

    const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", `feedback-export-${format(Date.now(), "yyyy-MM-dd")}.csv`);
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const exportToJSON = () => {
    if (feedbacks.length === 0) {
      alert("No feedback data to export");
      return;
    }

    const exportData = feedbacks.map((f) => ({
      ...f,
      formattedDate: format(f.timestamp, "yyyy-MM-dd HH:mm:ss"),
    }));

    const json = JSON.stringify(exportData, null, 2);
    const blob = new Blob([json], { type: "application/json;charset=utf-8;" });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", `feedback-export-${format(Date.now(), "yyyy-MM-dd")}.json`);
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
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
          <div className="flex flex-col gap-4 mb-6">
            <Link href="/">
              <Button variant="ghost" className="gap-2 w-fit" data-testid="link-back-to-public">
                <ArrowLeft className="w-4 h-4" />
                Back to Public Feedback
              </Button>
            </Link>

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-center gap-3">
                <BarChart3 className="w-8 h-8 text-primary" />
                <div>
                  <h1 className="text-3xl font-bold text-foreground">Internal Dashboard</h1>
                  <p className="text-sm text-muted-foreground">Customer feedback analytics and insights</p>
                </div>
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
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="outline"
                      className="gap-2"
                      disabled={feedbacks.length === 0}
                      data-testid="button-export-data"
                    >
                      <FileDown className="w-4 h-4" />
                      Export Data
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={exportToCSV} data-testid="menu-export-csv">
                      <FileDown className="w-4 h-4 mr-2" />
                      Export as CSV
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={exportToJSON} data-testid="menu-export-json">
                      <FileJson className="w-4 h-4 mr-2" />
                      Export as JSON
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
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
          </div>

          {feedbacks.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-card border border-card-border rounded-xl p-6">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Total Feedback</p>
                <p className="text-3xl font-bold text-foreground" data-testid="text-total-feedback">
                  {feedbacks.length}
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Products Reviewed</p>
                <p className="text-3xl font-bold text-foreground" data-testid="text-total-products">
                  {productSummaries.length}
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Average Rating</p>
                <p className="text-3xl font-bold text-foreground" data-testid="text-average-rating">
                  {productSummaries.length > 0
                    ? (
                        productSummaries.reduce((sum, p) => sum + p.averageRating, 0) /
                        productSummaries.length
                      ).toFixed(1)
                    : "N/A"}
                </p>
              </div>
            </div>
          )}
        </header>

        <div className="space-y-8">
          <div>
            <h2 className="text-xl font-semibold text-foreground mb-4">Product Performance</h2>
            {productSummaries.length === 0 ? (
              <div className="bg-card border border-card-border rounded-xl p-12 text-center">
                <BarChart3 className="w-12 h-12 text-muted mx-auto mb-3" />
                <p className="text-muted-foreground" data-testid="text-no-products">
                  No products to display yet. Waiting for customer feedback.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {productSummaries.map((summary) => (
                  <ProductSummaryCard key={summary.product} summary={summary} />
                ))}
              </div>
            )}
          </div>

          <div>
            <FeedbackList feedbacks={feedbacks} />
          </div>
        </div>
      </div>
    </div>
  );
}
